import { company } from "@/data/company";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#08080a] px-4 py-10 text-sm text-[var(--ink-muted)] sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {company.legalName}. Company No. {company.companyNumber}.
        </p>
        <nav className="flex gap-6" aria-label="Footer">
          <a href="#portfolio" className="hover:text-[var(--ink)]">
            Portfolio
          </a>
          <a href="#about" className="hover:text-[var(--ink)]">
            About
          </a>
          <a href="#contact" className="hover:text-[var(--ink)]">
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
