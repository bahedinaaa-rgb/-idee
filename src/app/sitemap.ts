import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.jackdecoration.uk";
  return [
    {
      url: base,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    { url: `${base}/#portfolio`, lastModified: new Date(), changeFrequency: "monthly" },
    { url: `${base}/#about`, lastModified: new Date(), changeFrequency: "yearly" },
    { url: `${base}/#contact`, lastModified: new Date(), changeFrequency: "yearly" },
    { url: `${base}/#quote`, lastModified: new Date(), changeFrequency: "yearly" },
  ];
}
