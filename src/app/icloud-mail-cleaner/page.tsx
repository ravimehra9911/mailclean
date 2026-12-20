import { ProviderPage, providerMetadata, type Provider } from "@/components/site/ProviderPage";

const P: Provider = {
  slug: "icloud-mail-cleaner",
  name: "iCloud Mail",
  title: "Free iCloud Mail Cleaner — Bulk Delete & Unsubscribe | MailClean",
  description: "Clean up iCloud Mail for free: find the senders filling your inbox and storage, bulk delete thousands of emails and unsubscribe.",
  lead: "Newsletters and old notifications quietly eat into your iCloud storage. MailClean shows which senders they come from and clears them in bulk — free, open source, and running on your own Mac, Windows PC or Linux machine.",
  steps: [
    "Download MailClean for macOS, Windows or Linux.",
    "Create an app-specific password for your Apple Account (MailClean shows the exact steps).",
    "In MailClean, add your iCloud address and the app-specific password, and let it scan your senders.",
    "Sort senders by storage or email count, then click Trash, Archive or Unsubscribe.",
  ],
  extras: [
    ["Not just for Mac", "MailClean runs on Windows and Linux too, so you can clean iCloud Mail from any computer."],
    ["Save attachments first", "Download every statement or invoice a sender sent in one go before you clean them up."],
  ],
  faq: [
    { q: "Does MailClean work with iCloud Mail?", a: "Yes. It connects over IMAP with an app-specific password from your Apple Account." },
    { q: "Does it upload my iCloud email anywhere?", a: "No. MailClean has no server. It talks to iCloud directly from your computer and saves only sender, date, size and flags." },
    { q: "Will cleaning up free iCloud storage?", a: "Mail you move to Trash stops counting once it's removed from Trash. Sorting senders by storage shows where the space goes." },
    { q: "Is it free?", a: "Yes, free and open source, with no account or subscription." },
  ],
  screenshot: "/screenshots/overview-dark.png",
};

export const metadata = providerMetadata(P);
export default function Page() { return <ProviderPage p={P} />; }
