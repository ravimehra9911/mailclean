// Small JSON-LD helpers for the website's inner pages (the landing page uses StructuredData.tsx).
// Only facts that are true — no ratings or reviews.

import { SITE_NAME, SITE_URL } from "@/lib/site";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script type="application/ld+json"
      // JSON.stringify output with "<" escaped so content can't close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />
  );
}

/** Breadcrumb trail: Home › …pages. Each item is [name, path]. */
export function breadcrumb(items: [string, string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"] as [string, string], ...items].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: i === 0 ? SITE_NAME : name,
      item: `${SITE_URL}${path}`,
    })),
  };
}

/** A web page that is about the MailClean app (the SoftwareApplication defined on the landing page). */
export function webPage(path: string, name: string, description: string, type = "WebPage") {
  return {
    "@type": type,
    "@id": `${SITE_URL}${path}#webpage`,
    url: `${SITE_URL}${path}`,
    name,
    description,
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#app` },
  };
}
