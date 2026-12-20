import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Analytics } from "@/components/site/Analytics";
import { breadcrumb, JsonLd, webPage } from "@/components/site/JsonLd";
import { Faq, faqJsonLd, SiteHeader, TryCta } from "@/components/site/SiteChrome";
import { CHECKED, COMPETITORS, MAILCLEAN, ROWS, type Fact, type Tool } from "@/lib/competitors";
import { SITE_NAME, SITE_URL } from "@/lib/site";

// "<Competitor> alternative" pages, one per tool in src/lib/competitors.ts. Every fact about the other
// tool comes from that file (taken from their own website); keep the wording here in line with it.

const WHY: Record<string, { lead: string; points: [string, string][] }> = {
  "clean-email": {
    lead: "Clean Email is a capable paid service, but it scans your mailbox from its own servers and reads your headers, including subject lines. MailClean does the same clean-up — bulk delete by sender, bulk unsubscribe, automatic rules — for free, from your own computer.",
    points: [
      ["Free instead of a subscription", "Clean Email's paid plans are a monthly or yearly subscription. MailClean is free and open source, with no limits on how many emails you clean."],
      ["Your mail stays on your computer", "Clean Email connects to your mailbox from its servers. MailClean talks to your provider directly from your machine — there is no MailClean server."],
      ["Subject lines never saved", "MailClean asks only for sender, date, size, flags, Gmail tab and the unsubscribe link. Subject lines are never saved or shown."],
    ],
  },
  "unroll-me": {
    lead: "Unroll.Me is free because, in its own words, it uses your data to fuel NielsenIQ's market research business. MailClean is free because it's open source — your email never reaches a server, so there's nothing to sell.",
    points: [
      ["No data sold, ever", "Unroll.Me reads your inbox for NielsenIQ research. MailClean has no server and no analytics in the app, so your email data never leaves your computer."],
      ["Real bulk delete", "Unroll.Me focuses on unsubscribing and its daily Rollup. MailClean also moves thousands of old emails per sender to Trash or Archive in one click."],
      ["Open source", "Anyone can read MailClean's code on GitHub and check exactly what it does with your mailbox."],
    ],
  },
  cleanfox: {
    lead: "Cleanfox is free, but it says that to keep it free it sells data for statistical purposes. MailClean gives you bulk delete and bulk unsubscribe for free without anyone reading your inbox.",
    points: [
      ["Free without selling data", "MailClean is open source and runs on your computer, so it has no reason — and no way — to sell what's in your email."],
      ["Clean every sender, not just newsletters", "Cleanfox centres on newsletters. MailClean ranks every sender by email count, storage and unread rate, and cleans any of them."],
      ["Desktop app", "MailClean runs on macOS, Windows and Linux, so you clean up on a big screen with sorting and filters."],
    ],
  },
  sanebox: {
    lead: "SaneBox is a paid service that sorts your incoming mail from its servers. If what you need is to clear years of clutter and unsubscribe in bulk, MailClean does that for free, on your own computer.",
    points: [
      ["Free", "SaneBox is a subscription. MailClean is free and open source."],
      ["Nothing processed on a server", "SaneBox reads your headers on its servers. MailClean connects to your provider straight from your machine."],
      ["Built for the backlog", "See your biggest senders, filter by year or Gmail tab, and trash or archive thousands of emails at once — with starred and important mail kept."],
    ],
  },
  mailstrom: {
    lead: "Mailstrom groups and bulk-deletes mail well, but it's a paid web service that stores subject lines and metadata. MailClean does bulk clean-up and unsubscribe for free, and never saves subject lines.",
    points: [
      ["Free instead of a subscription", "Mailstrom is a monthly or yearly plan. MailClean is free with no limits."],
      ["Subject lines never saved", "MailClean keeps only sender, date, size and flags. Your subject lines stay with your provider."],
      ["Runs on your computer", "No web service in the middle — MailClean talks to Gmail, Yahoo, iCloud or any IMAP mailbox directly."],
    ],
  },
  chuck: {
    lead: "Chuck also keeps your mail on your device, which we like — but it's for iPhone, iPad and Mac, and the free tier covers one account. MailClean is free for any number of accounts and runs on macOS, Windows and Linux.",
    points: [
      ["Windows and Linux too", "MailClean runs on macOS, Windows 10/11 and Linux, not only Apple devices."],
      ["Every account free", "Add Gmail, Yahoo, iCloud, AOL, Zoho and IMAP accounts side by side in one dashboard, at no cost."],
      ["Open source", "MailClean's code is public under the MIT license."],
    ],
  },
};

const tool = (id: string) => COMPETITORS.find((c) => c.id === id);

export function generateStaticParams() {
  return COMPETITORS.filter((c) => WHY[c.id]).map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const t = tool(id);
  if (!t || !WHY[id]) return {};
  const title = `Free ${t.name} alternative — MailClean, the private inbox cleaner`;
  const description = `Looking for a ${t.name} alternative? MailClean is free, open source and runs on your computer, so your email is never uploaded.`;
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: title },
    description,
    alternates: { canonical: `/alternatives/${id}` },
    openGraph: { title, description, url: `/alternatives/${id}`, siteName: SITE_NAME, type: "article",
      images: [{ url: "/screenshots/overview-dark.png", width: 1440, height: 900 }] },
  };
}

function Cell({ v }: { v: Fact }) {
  if (v === true) return <span className="font-semibold text-ok">Yes</span>;
  if (v === false) return <span className="text-subtle">No</span>;
  return <span>{v}</span>;
}

function HeadToHead({ other }: { other: Tool }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-card">
      <table className="w-full min-w-[560px] text-sm">
        <thead className="border-b border-line">
          <tr>
            <th className="px-4 py-3 text-left font-medium text-subtle"></th>
            <th scope="col" className="bg-accent/10 px-4 py-3 text-left font-semibold text-accent">MailClean</th>
            <th scope="col" className="px-4 py-3 text-left font-semibold">{other.name}</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.id} className="border-b border-line align-top last:border-0">
              <th scope="row" className="px-4 py-3 text-left font-medium">{r.label}</th>
              <td className="bg-accent/10 px-4 py-3"><Cell v={MAILCLEAN.facts[r.id]} /></td>
              <td className="px-4 py-3"><Cell v={other.facts[r.id]} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function AlternativePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = tool(id);
  const why = WHY[id];
  if (!t || !why) notFound();

  const faq = [
    { q: `Is MailClean really free?`, a: "Yes. It's free and open source under the MIT license, with no account, subscription or limits." },
    { q: `Can I switch from ${t.name} to MailClean?`, a: `Yes. Download MailClean, create an app password at your email provider and connect your mailbox. If you no longer use ${t.name}, remember to remove its access in your Google, Yahoo or Apple account settings.` },
    { q: "Does MailClean read my emails?", a: "No. It asks your provider only for each email's sender, date, size, read/starred status, Gmail tab and unsubscribe link. Message text is never downloaded and subject lines are never saved." },
    { q: "Which email providers does it support?", a: "Gmail and Google Workspace, Yahoo Mail, iCloud Mail, AOL, Zoho and any IMAP mailbox. Outlook and Hotmail are not supported yet." },
  ];
  const others = COMPETITORS.filter((c) => c.id !== id && WHY[c.id]);

  return (
    <div className="min-h-screen">
      <Analytics />
      <JsonLd data={{ "@graph": [
        webPage(`/alternatives/${id}`, `${t.name} alternative`, why.lead),
        breadcrumb([["Compare", "/compare"], [`${t.name} alternative`, `/alternatives/${id}`]]),
        faqJsonLd(faq),
      ] }} />
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-14">
        <p className="text-sm font-medium text-accent"><a href="/compare" className="hover:underline">Compare</a> › {t.name} alternative</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">A free, private {t.name} alternative</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-subtle">{why.lead}</p>

        <section className="mt-10 grid gap-6 md:grid-cols-3">
          {why.points.map(([h, d]) => (
            <div key={h} className="rounded-2xl border border-line bg-card p-6">
              <h2 className="font-semibold">{h}</h2>
              <p className="mt-2 text-sm leading-relaxed text-subtle">{d}</p>
            </div>
          ))}
        </section>

        <h2 className="mt-12 text-2xl font-semibold">MailClean vs {t.name}</h2>
        <div className="mt-4"><HeadToHead other={t} /></div>
        <p className="mt-3 text-xs leading-relaxed text-subtle">
          Facts about {t.name} are from <a href={t.source} rel="nofollow noopener" className="underline hover:text-ink">its own website</a>, checked in {CHECKED}, and may have changed.
          {" "}{t.name} is a trademark of its owner; MailClean is not affiliated with it.
        </p>

        <Faq items={faq} />
        <TryCta title={`Switch from ${t.name} to MailClean`} />

        <nav className="mt-12 text-sm text-subtle">
          Other comparisons:{" "}
          {others.map((o, i) => (
            <span key={o.id}>{i > 0 && " · "}<a href={`/alternatives/${o.id}`} className="underline hover:text-ink">{o.name} alternative</a></span>
          ))}
          {" · "}<a href="/compare" className="underline hover:text-ink">All inbox cleaners compared</a>
        </nav>
      </main>
    </div>
  );
}
