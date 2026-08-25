"use client";

import { useExperience } from "@/store/experience";
import { company } from "@/data/company";

interface IntroScreenProps {
  onEnter: () => void;
}

export function IntroScreen({ onEnter }: IntroScreenProps) {
  const entered = useExperience((s) => s.entered);

  if (entered) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#08080a] px-6 text-center"
      aria-hidden={entered}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,164,92,0.08),_transparent_65%)]" />

      <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.45em] text-[var(--gold)]">
        {company.location}
      </p>

      <h1 className="font-display max-w-3xl text-4xl leading-tight text-[var(--ink)] sm:text-6xl">
        {company.legalName}
      </h1>

      <p className="mt-3 text-sm uppercase tracking-[0.35em] text-[var(--ink-muted)] sm:text-base">
        {company.tagline}
      </p>

      <p className="mt-8 max-w-xl text-balance text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
        Step inside a home transformed by a single team of tradespeople —
        painting, kitchens, bathrooms, flooring, tiling, joinery, plastering,
        maintenance and full renovation, room by room.
      </p>

      <button
        type="button"
        onClick={onEnter}
        className="group relative mt-12 inline-flex items-center gap-3 border border-[var(--gold)] px-8 py-4 text-xs font-semibold uppercase tracking-[0.35em] text-[var(--gold)] transition-colors hover:bg-[var(--gold)] hover:text-[#16140f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gold)]"
      >
        Enter Experience
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="transition-transform group-hover:translate-x-1"
        >
          <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <p className="mt-6 text-xs text-[var(--ink-muted)]">
        A cinematic, interactive walkthrough. Best experienced with sound off, in full screen.
      </p>
    </div>
  );
}
