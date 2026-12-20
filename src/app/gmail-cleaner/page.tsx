import { ProviderPage, providerMetadata, type Provider } from "@/components/site/ProviderPage";

const P: Provider = {
  slug: "gmail-cleaner",
  name: "Gmail",
  title: "Free Gmail Cleaner — Bulk Delete & Unsubscribe | MailClean",
  description: "Clean up Gmail for free: see which senders fill your inbox, bulk delete thousands of emails, clean just Promotions and unsubscribe in one click.",
  lead: "Years of promotions and newsletters filling your Gmail and your Google storage? MailClean shows which senders they come from, then trashes, archives or unsubscribes from them in bulk — from your own computer, without giving a company access to your mailbox.",
  steps: [
    "Download MailClean for macOS, Windows or Linux.",
    "Turn on 2-Step Verification in your Google Account, then create an app password at myaccount.google.com/apppasswords.",
    "In MailClean, add your Gmail address and the app password. It scans your senders — no email text is downloaded.",
    "Sort by email count or storage, pick a Gmail tab like Promotions, select senders and click Trash, Archive or Unsubscribe.",
  ],
  extras: [
    ["Clean just a Gmail tab", "Filter to Promotions, Social, Updates, Forums or Purchases, and every total and clean-up covers only that tab."],
    ["Filter by date", "Clean only mail older than a year, or any date range you choose."],
  ],
  faq: [
    { q: "Is there a free Gmail cleaner that doesn't read my emails?", a: "MailClean is free and open source and runs on your computer. It reads only each email's sender, date, size, flags, Gmail tab and unsubscribe link — never the message text, and it never saves subject lines." },
    { q: "Will it free up Google storage?", a: "Emails you move to Trash stop counting once Gmail empties the Trash (after about 30 days) or when you empty it yourself. Sorting senders by storage shows which ones take the most space." },
    { q: "Why an app password instead of “Sign in with Google”?", a: "An app password lets the app on your computer talk directly to Gmail, with no third-party service in between. You can revoke it any time in your Google Account." },
    { q: "Will it delete my starred or important emails?", a: "No. “Keep starred & important” is on by default, so those stay where they are when you clean a sender." },
  ],
  screenshot: "/screenshots/gmail-promotions-dark.png",
};

export const metadata = providerMetadata(P);
export default function Page() { return <ProviderPage p={P} />; }
