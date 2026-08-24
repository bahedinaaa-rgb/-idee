import { company } from "@/data/company";
import { services } from "@/data/services";

export function AboutSection() {
  return (
    <section id="about" className="bg-[#0d0d0e] px-4 py-24 sm:px-8" aria-label="About">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-[var(--gold)]">
            About Jack Decoration
          </p>
          <h2 className="font-display mt-2 text-3xl text-[var(--ink)] sm:text-4xl">
            {company.tagline}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
            {company.legalName} provides renovation, decorating and
            maintenance services across {company.serviceArea}. Rather than
            coordinating separate painters, joiners, tilers and fitters
            yourself, one team carries the project from first fix through to
            final finish.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
            That covers everything from a single room refresh to a full
            property renovation — painting and decorating, kitchen and
            bathroom fitting, flooring, tiling, joinery, plastering and
            ongoing property maintenance — all under one point of contact.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.25em] text-[var(--ink-muted)]">
                Trades covered
              </dt>
              <dd className="font-display mt-1 text-3xl text-[var(--gold)]">
                {services.length}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.25em] text-[var(--ink-muted)]">
                Points of contact
              </dt>
              <dd className="font-display mt-1 text-3xl text-[var(--gold)]">1</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.25em] text-[var(--ink-muted)]">
                Based in
              </dt>
              <dd className="font-display mt-1 text-xl text-[var(--ink)]">
                Edinburgh
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-8">
          <h3 className="font-display text-xl text-[var(--ink)]">Company Details</h3>
          <dl className="mt-5 space-y-4 text-sm">
            <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
              <dt className="text-[var(--ink-muted)]">Company</dt>
              <dd className="text-right text-[var(--ink)]">{company.legalName}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
              <dt className="text-[var(--ink-muted)]">Company Number</dt>
              <dd className="text-right text-[var(--ink)]">{company.companyNumber}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
              <dt className="text-[var(--ink-muted)]">Director</dt>
              <dd className="text-right text-[var(--ink)]">{company.director}</dd>
            </div>
            <div className="flex justify-between gap-4 pb-1">
              <dt className="text-[var(--ink-muted)]">Location</dt>
              <dd className="text-right text-[var(--ink)]">{company.location}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
