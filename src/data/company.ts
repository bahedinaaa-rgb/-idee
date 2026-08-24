// Tenant/company profile. Structured so this shape can later be loaded
// per-tenant from a database instead of a static import, without touching
// any component that consumes it.

export interface CompanyBrand {
  primary: string;
  secondary: string;
  accent: string;
}

export interface Company {
  id: string;
  name: string;
  legalName: string;
  tagline: string;
  phone: string;
  phoneHref: string;
  email: string;
  whatsapp?: string;
  address: {
    line1: string;
    city: string;
    postcode: string;
    country: string;
  };
  companyNumber: string;
  director: string;
  location: string;
  serviceArea: string;
  brand: CompanyBrand;
}

export const company: Company = {
  id: "jack-decoration",
  name: "Jack Decoration",
  legalName: "Jack Decoration Ltd",
  tagline: "One Contractor. Multiple Trades.",
  phone: "07951 313333",
  phoneHref: "tel:+447951313333",
  email: "info@jackdecoration.uk",
  whatsapp: "https://wa.me/447951313333",
  address: {
    line1: "Wardieburn Road",
    city: "Edinburgh",
    postcode: "EH5 1LZ",
    country: "United Kingdom",
  },
  companyNumber: "SC870764",
  director: "Suhel Mohamed Al-Ali",
  location: "Edinburgh, Scotland, United Kingdom",
  serviceArea: "Edinburgh and the surrounding areas",
  brand: {
    primary: "#0b0c0e",
    secondary: "#c9a45c",
    accent: "#e8e4dc",
  },
};
