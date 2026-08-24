import type { Metadata } from "next";
import "./globals.css";
import { company } from "@/data/company";

const siteUrl = "https://www.jackdecoration.uk";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${company.legalName} | Interior Renovation Specialists, Edinburgh`,
    template: `%s | ${company.legalName}`,
  },
  description:
    "Jack Decoration Ltd delivers painting & decorating, kitchen and bathroom fitting, flooring, tiling, joinery, plastering, property maintenance and full property renovation across Edinburgh — one contractor, multiple trades.",
  keywords: [
    "Jack Decoration",
    "Edinburgh painters and decorators",
    "kitchen fitting Edinburgh",
    "bathroom fitting Edinburgh",
    "flooring Edinburgh",
    "tiling Edinburgh",
    "property renovation Edinburgh",
  ],
  authors: [{ name: company.legalName }],
  openGraph: {
    title: `${company.legalName} — One Contractor. Multiple Trades.`,
    description:
      "An interactive walkthrough of Jack Decoration's renovation and decorating services in Edinburgh: painting, kitchens, bathrooms, flooring, tiling, joinery, plastering, maintenance and full renovation.",
    url: siteUrl,
    siteName: company.legalName,
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${company.legalName} — One Contractor. Multiple Trades.`,
    description:
      "Painting, kitchens, bathrooms, flooring, tiling, joinery, plastering, maintenance and full renovation across Edinburgh.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: company.legalName,
  telephone: company.phone,
  email: company.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.line1,
    addressLocality: company.address.city,
    postalCode: company.address.postcode,
    addressCountry: "GB",
  },
  areaServed: company.serviceArea,
  founder: company.director,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
