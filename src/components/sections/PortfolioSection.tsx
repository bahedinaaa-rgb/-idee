"use client";

import { forwardRef, useEffect, useState } from "react";
import { portfolio, getProjectsByCategory } from "@/data/portfolio";
import type { ServiceCategory } from "@/data/services";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";

const categories: { id: ServiceCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "painting", label: "Painting" },
  { id: "kitchens", label: "Kitchens" },
  { id: "bathrooms", label: "Bathrooms" },
  { id: "flooring", label: "Flooring" },
  { id: "tiling", label: "Tiling" },
  { id: "renovation", label: "Renovation" },
];

interface PortfolioSectionProps {
  activeCategory?: ServiceCategory | "all";
}

export const PortfolioSection = forwardRef<HTMLElement, PortfolioSectionProps>(
  function PortfolioSection({ activeCategory }, ref) {
    const [filter, setFilter] = useState<ServiceCategory | "all">(activeCategory ?? "all");
    const projects = getProjectsByCategory(filter);

    useEffect(() => {
      if (activeCategory) setFilter(activeCategory);
    }, [activeCategory]);

    return (
      <section
        id="portfolio"
        ref={ref}
        className="bg-[#0a0a0b] px-4 py-24 sm:px-8"
        aria-label="Portfolio"
      >
        <div className="mx-auto max-w-6xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-[var(--gold)]">
            Our Work
          </p>
          <h2 className="font-display mt-2 text-3xl text-[var(--ink)] sm:text-4xl">Portfolio</h2>
          <p className="mt-3 max-w-2xl text-[var(--ink-muted)]">
            A representative selection of the trades we cover. Drag the
            divider on any project to compare before and after.
          </p>

          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter portfolio by category">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={filter === c.id}
                onClick={() => setFilter(c.id)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition-colors ${
                  filter === c.id
                    ? "border-[var(--gold)] bg-[var(--gold)]/15 text-[var(--gold-soft)]"
                    : "border-white/15 text-[var(--ink-muted)] hover:border-white/40"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.id}
                className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]"
              >
                <div className="aspect-[4/3]">
                  <BeforeAfterSlider
                    beforeImage={project.beforeImage}
                    afterImage={project.afterImage}
                    alt={project.title}
                    className="h-full w-full"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
                    {project.category}
                  </p>
                  <h3 className="font-display mt-1 text-lg text-[var(--ink)]">{project.title}</h3>
                  <p className="mt-2 text-sm text-[var(--ink-muted)]">{project.description}</p>
                </div>
              </article>
            ))}
          </div>

          {projects.length === 0 && (
            <p className="mt-10 text-[var(--ink-muted)]">
              No projects in this category yet — check back soon.
            </p>
          )}

          <p className="mt-6 text-xs text-[var(--ink-muted)]">
            Showing {projects.length} of {portfolio.length} representative
            projects.
          </p>
        </div>
      </section>
    );
  }
);
