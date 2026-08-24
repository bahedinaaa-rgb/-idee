"use client";

import { useExperience } from "@/store/experience";
import { company } from "@/data/company";

interface HUDProps {
  canToggleSimple: boolean;
}

export function HUD({ canToggleSimple }: HUDProps) {
  const { entered, exitToLanding, simpleMode, setSimpleMode } = useExperience();

  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-4 py-4 sm:px-8 sm:py-6">
      <button
        type="button"
        onClick={() => entered && exitToLanding()}
        className="pointer-events-auto font-display text-sm tracking-[0.2em] text-[var(--ink)] sm:text-base"
      >
        {company.name.toUpperCase()}
      </button>

      <div className="pointer-events-auto flex items-center gap-2 sm:gap-4">
        {canToggleSimple && (
          <button
            type="button"
            onClick={() => setSimpleMode(!simpleMode)}
            className="rounded-full border border-white/20 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-muted)] transition-colors hover:border-white/50 hover:text-[var(--ink)] sm:px-4 sm:text-[11px]"
          >
            {simpleMode ? "3D View" : "Simple View"}
          </button>
        )}
        <a
          href={company.phoneHref}
          className="hidden rounded-full border border-white/20 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--ink)] transition-colors hover:border-white/50 sm:inline-block"
        >
          {company.phone}
        </a>
      </div>
    </header>
  );
}
