import { company } from "@/data/company";

export function ContactSection() {
  return (
    <section id="contact" className="bg-[#0a0a0b] px-4 py-24 sm:px-8" aria-label="Contact">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-[var(--gold)]">
          Get In Touch
        </p>
        <h2 className="font-display mt-2 text-3xl text-[var(--ink)] sm:text-4xl">
          Ready to start your project?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[var(--ink-muted)]">
          Call, email or send a WhatsApp message and we&apos;ll get back to
          you to discuss your property in {company.address.city}.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <a
            href={company.phoneHref}
            className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-6 py-8 transition-colors hover:border-[var(--gold)]"
          >
            <span className="text-[11px] uppercase tracking-[0.25em] text-[var(--ink-muted)]">Call Now</span>
            <span className="font-display text-lg text-[var(--ink)]">{company.phone}</span>
          </a>
          <a
            href={`mailto:${company.email}`}
            className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-6 py-8 transition-colors hover:border-[var(--gold)]"
          >
            <span className="text-[11px] uppercase tracking-[0.25em] text-[var(--ink-muted)]">Email Us</span>
            <span className="font-display text-lg text-[var(--ink)] break-all">{company.email}</span>
          </a>
          {company.whatsapp && (
            <a
              href={company.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-6 py-8 transition-colors hover:border-[var(--gold)]"
            >
              <span className="text-[11px] uppercase tracking-[0.25em] text-[var(--ink-muted)]">WhatsApp</span>
              <span className="font-display text-lg text-[var(--ink)]">Message Us</span>
            </a>
          )}
        </div>

        <address className="mt-10 not-italic text-sm leading-relaxed text-[var(--ink-muted)]">
          {company.address.line1}
          <br />
          {company.address.city}, {company.address.postcode}
          <br />
          {company.address.country}
        </address>

        <a
          href="#quote"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-8 py-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#16140f] transition-transform hover:scale-[1.03]"
        >
          Request a Free Quote
        </a>
      </div>
    </section>
  );
}
