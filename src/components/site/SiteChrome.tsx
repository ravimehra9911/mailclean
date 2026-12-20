import { ThemeToggle } from "@/components/ThemeToggle";

// Header and closing call-to-action shared by the website's content pages (alternatives, provider guides).

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-3">
        <a href="/" className="flex items-center gap-2 font-semibold">
          <img src="/brand/mailclean-mark-sm.png" alt="" width={50} height={28} className="h-7 w-auto" /> MailClean
        </a>
        <div className="ml-auto flex items-center gap-4 text-sm text-subtle">
          <a href="/download" className="hidden hover:text-ink sm:inline">Download</a>
          <a href="/demo" className="hidden hover:text-ink sm:inline">Live demo</a>
          <a href="/compare" className="hidden hover:text-ink sm:inline">Compare</a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

export function TryCta({ title = "Try MailClean free" }: { title?: string }) {
  return (
    <section className="mt-12 rounded-2xl border border-line bg-card p-8 text-center">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="mx-auto mt-2 max-w-xl text-subtle">
        No account, no subscription. Download the app for macOS, Windows or Linux, or try the web demo with sample data first.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a href="/download" data-track="cta_download" className="inline-flex h-11 items-center rounded-xl bg-accent px-6 font-medium text-white hover:opacity-90">Download free</a>
        <a href="/demo" data-track="open_demo" className="inline-flex h-11 items-center rounded-xl border border-line px-6 font-medium hover:bg-muted">Try the live demo →</a>
      </div>
    </section>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-semibold">Questions</h2>
      <div className="mt-4 divide-y divide-line rounded-2xl border border-line bg-card">
        {items.map((f) => (
          <div key={f.q} className="p-5">
            <h3 className="font-semibold">{f.q}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-subtle">{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export const faqJsonLd = (items: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
