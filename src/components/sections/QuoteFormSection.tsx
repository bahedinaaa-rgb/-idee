"use client";

import { forwardRef, useState, type FormEvent } from "react";
import { services } from "@/data/services";
import { company } from "@/data/company";
import {
  validateQuoteForm,
  type QuoteFormValues,
  type QuoteFormErrors,
} from "@/lib/quoteValidation";

const propertyTypes = ["House", "Flat / Apartment", "Commercial", "Other"];
const budgets = ["Under £2,000", "£2,000–£5,000", "£5,000–£15,000", "£15,000+", "Not sure yet"];
const contactMethods = ["Phone", "Email", "WhatsApp"];

const emptyValues: QuoteFormValues = {
  name: "",
  phone: "",
  email: "",
  propertyType: "",
  service: "",
  location: "",
  description: "",
  budget: "",
  preferredContact: "",
};

interface QuoteFormSectionProps {
  prefillServiceSlug?: string;
}

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "delivered" }
  | { status: "captured-not-delivered"; message: string }
  | { status: "error"; message: string };

export const QuoteFormSection = forwardRef<HTMLElement, QuoteFormSectionProps>(
  function QuoteFormSection({ prefillServiceSlug }, ref) {
    const [values, setValues] = useState<QuoteFormValues>({
      ...emptyValues,
      service: prefillServiceSlug ?? "",
    });
    const [photos, setPhotos] = useState<File[]>([]);
    const [errors, setErrors] = useState<QuoteFormErrors>({});
    const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });

    function update<K extends keyof QuoteFormValues>(key: K, value: QuoteFormValues[K]) {
      setValues((v) => ({ ...v, [key]: value }));
    }

    function handleFiles(fileList: FileList | null) {
      if (!fileList) return;
      const files = Array.from(fileList).slice(0, 6);
      setPhotos(files);
    }

    async function handleSubmit(e: FormEvent) {
      e.preventDefault();
      const validationErrors = validateQuoteForm(values);
      setErrors(validationErrors);
      if (Object.keys(validationErrors).length > 0) return;

      setSubmitState({ status: "submitting" });

      const formData = new FormData();
      (Object.keys(values) as (keyof QuoteFormValues)[]).forEach((key) =>
        formData.append(key, values[key])
      );
      photos.forEach((file) => formData.append("photos", file));

      try {
        const res = await fetch("/api/quote", { method: "POST", body: formData });
        const data = await res.json();

        if (data.ok && data.delivered) {
          setSubmitState({ status: "delivered" });
        } else if (res.status === 422) {
          setErrors(data.errors ?? {});
          setSubmitState({ status: "idle" });
        } else {
          setSubmitState({
            status: "captured-not-delivered",
            message: data.message ?? "Please contact us directly to complete your request.",
          });
        }
      } catch {
        setSubmitState({
          status: "error",
          message: "We couldn't reach the server. Please call or email us directly.",
        });
      }
    }

    if (submitState.status === "delivered") {
      return (
        <section id="quote" ref={ref} className="bg-[#0d0d0e] px-4 py-24 sm:px-8">
          <div className="mx-auto max-w-xl rounded-xl border border-[var(--gold)]/40 bg-white/[0.02] p-10 text-center">
            <h2 className="font-display text-2xl text-[var(--ink)]">Thank you</h2>
            <p className="mt-3 text-[var(--ink-muted)]">
              Your quote request has been sent. We&apos;ll be in touch shortly.
            </p>
          </div>
        </section>
      );
    }

    return (
      <section id="quote" ref={ref} className="bg-[#0d0d0e] px-4 py-24 sm:px-8" aria-label="Request a free quote">
        <div className="mx-auto max-w-3xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-[var(--gold)]">
            Free Quote
          </p>
          <h2 className="font-display mt-2 text-3xl text-[var(--ink)] sm:text-4xl">
            Tell us about your project
          </h2>

          {(submitState.status === "captured-not-delivered" || submitState.status === "error") && (
            <div
              role="alert"
              className="mt-6 rounded-lg border border-amber-400/40 bg-amber-400/10 p-4 text-sm text-amber-200"
            >
              <p>{submitState.message}</p>
              <p className="mt-2">
                Call{" "}
                <a href={company.phoneHref} className="underline">
                  {company.phone}
                </a>{" "}
                or email{" "}
                <a href={`mailto:${company.email}`} className="underline">
                  {company.email}
                </a>
                .
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Field label="Full Name" htmlFor="name" error={errors.name}>
              <input
                id="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={(e) => update("name", e.target.value)}
                className={inputClass(!!errors.name)}
              />
            </Field>

            <Field label="Phone" htmlFor="phone" error={errors.phone}>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={(e) => update("phone", e.target.value)}
                className={inputClass(!!errors.phone)}
              />
            </Field>

            <Field label="Email" htmlFor="email" error={errors.email}>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => update("email", e.target.value)}
                className={inputClass(!!errors.email)}
              />
            </Field>

            <Field label="Property Type" htmlFor="propertyType" error={errors.propertyType}>
              <select
                id="propertyType"
                value={values.propertyType}
                onChange={(e) => update("propertyType", e.target.value)}
                className={inputClass(!!errors.propertyType)}
              >
                <option value="">Select…</option>
                {propertyTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Service" htmlFor="service" error={errors.service}>
              <select
                id="service"
                value={values.service}
                onChange={(e) => update("service", e.target.value)}
                className={inputClass(!!errors.service)}
              >
                <option value="">Select…</option>
                {services.map((s) => (
                  <option key={s.id} value={s.slug}>
                    {s.title}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Location / Postcode" htmlFor="location" error={errors.location}>
              <input
                id="location"
                type="text"
                value={values.location}
                onChange={(e) => update("location", e.target.value)}
                className={inputClass(!!errors.location)}
              />
            </Field>

            <Field label="Budget (optional)" htmlFor="budget">
              <select
                id="budget"
                value={values.budget}
                onChange={(e) => update("budget", e.target.value)}
                className={inputClass(false)}
              >
                <option value="">Select…</option>
                {budgets.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </Field>

            <fieldset>
              <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--ink-muted)]">
                Preferred Contact Method
              </legend>
              <div className="flex flex-wrap gap-4">
                {contactMethods.map((m) => (
                  <label key={m} className="flex items-center gap-2 text-sm text-[var(--ink)]">
                    <input
                      type="radio"
                      name="preferredContact"
                      value={m}
                      checked={values.preferredContact === m}
                      onChange={(e) => update("preferredContact", e.target.value)}
                    />
                    {m}
                  </label>
                ))}
              </div>
              {errors.preferredContact && (
                <p className="mt-1 text-xs text-red-400">{errors.preferredContact}</p>
              )}
            </fieldset>

            <Field label="Project Description" htmlFor="description" error={errors.description} full>
              <textarea
                id="description"
                rows={4}
                value={values.description}
                onChange={(e) => update("description", e.target.value)}
                className={inputClass(!!errors.description)}
              />
            </Field>

            <Field label="Upload Photos (optional)" htmlFor="photos" full>
              <input
                id="photos"
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => handleFiles(e.target.files)}
                className="block w-full text-sm text-[var(--ink-muted)] file:mr-4 file:rounded-full file:border-0 file:bg-[var(--gold)] file:px-4 file:py-2 file:text-xs file:font-semibold file:uppercase file:tracking-wide file:text-[#16140f]"
              />
              {photos.length > 0 && (
                <p className="mt-1 text-xs text-[var(--ink-muted)]">{photos.length} file(s) selected</p>
              )}
            </Field>

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={submitState.status === "submitting"}
                className="w-full rounded-full bg-[var(--gold)] px-8 py-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#16140f] transition-transform hover:scale-[1.01] disabled:opacity-60 sm:w-auto"
              >
                {submitState.status === "submitting" ? "Sending…" : "Request Free Quote"}
              </button>
            </div>
          </form>
        </div>
      </section>
    );
  }
);

function inputClass(hasError: boolean) {
  return `w-full rounded-lg border bg-black/30 px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--gold)] ${
    hasError ? "border-red-400/60" : "border-white/15"
  }`;
}

function Field({
  label,
  htmlFor,
  error,
  full,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  full?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={full ? "sm:col-span-2" : undefined}>
      <label htmlFor={htmlFor} className="mb-2 block text-xs font-semibold uppercase tracking-[0.25em] text-[var(--ink-muted)]">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1 text-xs text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
