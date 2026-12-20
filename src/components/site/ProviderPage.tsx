import type { Metadata } from "next";
import { Analytics } from "@/components/site/Analytics";
import { breadcrumb, JsonLd, webPage } from "@/components/site/JsonLd";
import { Faq, faqJsonLd, SiteHeader, TryCta } from "@/components/site/SiteChrome";
import { SITE_NAME, SITE_URL } from "@/lib/site";

// Landing pages for people searching for a cleaner for one email provider (/gmail-cleaner, …).
// Keep every statement in line with what the app does (see src/app/llms.txt/route.ts for the facts).

export interface Provider {
  slug: string;
  name: string; // "Gmail"
  title: string;
  description: string;
  lead: string;
  steps: string[];
  extras: [string, string][];
  faq: { q: string; a: string }[];
  screenshot: string;
}

export function providerMetadata(p: Provider): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: `/${p.slug}` },
    openGraph: { title: p.title, description: p.description, url: `/${p.slug}`, siteName: SITE_NAME, type: "article",
      images: [{ url: p.screenshot, width: 1440, height: 900 }] },
  };
}

const COMMON: [string, string][] = [
  ["See who fills your inbox", "Every sender ranked by number of emails, storage used and how many you never opened."],
  ["Clean up in one click", "Move thousands of emails from the senders you pick to Trash or Archive. Starred and important emails stay, and Trash keeps mail for about 30 days."],
  ["Bulk unsubscribe", "Pick dozens of newsletters and unsubscribe from all of them, with a review of what will happen before anything runs."],
  ["Rules that keep it clean", "Always trash a sender, or archive old promotions — applied after every sync."],
];

export function ProviderPage({ p }: { p: Provider }) {
  return (
    <div className="min-h-screen">
      <Analytics />
      <JsonLd data={{ "@graph": [
        webPage(`/${p.slug}`, p.title, p.description),
        breadcrumb([[`${p.name} cleaner`, `/${p.slug}`]]),
        faqJsonLd(p.faq),
      ] }} />
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-14">
        <p className="text-sm font-medium text-accent">{p.name} cleaner</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">Clean up your {p.name} inbox, free and privately</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-subtle">{p.lead}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="/download" data-track="cta_download" className="inline-flex h-11 items-center rounded-xl bg-accent px-6 font-medium text-white hover:opacity-90">Download free</a>
          <a href="/demo" data-track="open_demo" className="inline-flex h-11 items-center rounded-xl border border-line px-6 font-medium hover:bg-muted">Try the live demo →</a>
        </div>

        <img src={p.screenshot} alt={`MailClean cleaning a ${p.name} inbox (sample data)`} width={1440} height={900} loading="lazy"
          className="mt-10 w-full rounded-2xl border border-line" />

        <section className="mt-12 grid gap-6 md:grid-cols-2">
          {[...COMMON, ...p.extras].map(([h, d]) => (
            <div key={h} className="rounded-2xl border border-line bg-card p-6">
              <h2 className="font-semibold">{h}</h2>
              <p className="mt-2 text-sm leading-relaxed text-subtle">{d}</p>
            </div>
          ))}
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold">How to clean up {p.name} with MailClean</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-6 leading-relaxed">
            {p.steps.map((s) => <li key={s}>{s}</li>)}
          </ol>
        </section>

        <section className="mt-12 rounded-2xl border border-line bg-card p-6">
          <h2 className="font-semibold">Your email stays on your computer</h2>
          <p className="mt-2 text-sm leading-relaxed text-subtle">
            MailClean is a desktop app that connects to {p.name} directly — there is no MailClean server. It asks only for each
            email&apos;s sender, date, size, flags and unsubscribe link, never downloads message text and never saves subject lines.
            The code is open source, so anyone can check.
          </p>
        </section>

        <Faq items={p.faq} />
        <TryCta />
        <p className="mt-10 text-sm text-subtle">
          Also: <a href="/gmail-cleaner" className="underline hover:text-ink">Gmail cleaner</a> · <a href="/yahoo-mail-cleaner" className="underline hover:text-ink">Yahoo Mail cleaner</a> · <a href="/icloud-mail-cleaner" className="underline hover:text-ink">iCloud Mail cleaner</a> · <a href="/compare" className="underline hover:text-ink">Compare inbox cleaners</a>
        </p>
      </main>
    </div>
  );
}
