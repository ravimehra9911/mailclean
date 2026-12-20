import type { Metadata } from "next";
import Dashboard from "@/components/Dashboard";
import { Analytics } from "@/components/site/Analytics";
import { breadcrumb, JsonLd, webPage } from "@/components/site/JsonLd";

export const metadata: Metadata = {
  title: { absolute: "MailClean Live Demo — Try the Inbox Cleaner in Your Browser" },
  description:
    "Try MailClean with sample data, no download or sign-in. See top senders, filter by date, bulk delete and unsubscribe, then get the free app.",
  alternates: { canonical: "/demo" },
  openGraph: {
    title: "MailClean Live Demo",
    description: "Try the free, private inbox cleaner in your browser with sample data.",
    url: "/demo",
    images: [{ url: "/screenshots/senders-light.png", width: 1440, height: 900, alt: "MailClean sender list" }],
  },
};

// The hosted web demo (sample data; see src/lib/demo.ts).
export default function DemoPage() {
  return (
    <>
      {/* The dashboard renders its own headings after it loads; this gives the server-rendered page a title
          that matches what it is (screen readers and search engines). */}
      <h1 className="sr-only">MailClean live demo: try the free inbox cleaner in your browser with sample data</h1>
      <JsonLd data={{ "@graph": [
        webPage("/demo", "MailClean Live Demo", "Try MailClean with sample data — no download or sign-in."),
        breadcrumb([["Live demo", "/demo"]]),
      ] }} />
      <Dashboard />
      <Analytics />
    </>
  );
}
