import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { COMPETITORS } from "@/lib/competitors";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/download`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/compare`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/demo`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    ...["gmail-cleaner", "yahoo-mail-cleaner", "icloud-mail-cleaner"].map((slug) => (
      { url: `${SITE_URL}/${slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...COMPETITORS.map((c) => (
      { url: `${SITE_URL}/alternatives/${c.id}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${SITE_URL}/llms.txt`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
  ];
}
