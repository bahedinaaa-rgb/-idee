"use client";

import { services } from "@/data/services";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

interface SimpleExperienceProps {
  onRequestQuote: (serviceSlug: string) => void;
  onViewProjects: (category: string) => void;
}

// Non-3D, fully static fallback used when reduced-motion is requested,
// WebGL is unavailable, or the visitor opts out of the cinematic view.
// Presents the same nine services with the same before/after imagery and
// calls-to-action, in plain accessible HTML.
export function SimpleExperience({ onRequestQuote, onViewProjects }: SimpleExperienceProps) {
  return (
    <div className="h-full w-full overflow-y-auto bg-[#0a0a0b] px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="font-display text-3xl text-[var(--ink)] sm:text-4xl">
          Our Services
        </h1>
        <p className="mt-2 max-w-xl text-[var(--ink-muted)]">
          A simplified, static view of the same nine trades shown in the
          interactive experience.
        </p>

        <ul className="mt-10 flex flex-col gap-16">
          {services.map((service) => (
            <li key={service.id} className="border-t border-white/10 pt-8">
              <h2 className="font-display text-2xl text-[var(--ink)]">{service.title}</h2>
              <p className="mt-2 max-w-2xl text-[var(--ink-muted)]">{service.description}</p>

              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-[var(--ink-muted)]">
                {service.features.map((f) => (
                  <li key={f} className="before:mr-2 before:content-['—']">
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-5 aspect-video max-w-xl">
                <BeforeAfterSlider
                  beforeImage={service.beforeImage}
                  afterImage={service.afterImage}
                  alt={service.title}
                  className="h-full w-full"
                />
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onViewProjects(service.category)}
                  className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--ink)] hover:border-white/50"
                >
                  View Projects
                </button>
                <button
                  type="button"
                  onClick={() => onRequestQuote(service.slug)}
                  className="rounded-full bg-[var(--gold)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.25em] text-[#16140f] hover:scale-[1.03]"
                >
                  Request a Quote
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
