import { ProviderPage, providerMetadata, type Provider } from "@/components/site/ProviderPage";

const P: Provider = {
  slug: "yahoo-mail-cleaner",
  name: "Yahoo Mail",
  title: "Free Yahoo Mail Cleaner — Bulk Delete & Unsubscribe | MailClean",
  description: "Clean up Yahoo Mail for free: see which senders fill your inbox, bulk delete thousands of emails and unsubscribe from newsletters.",
  lead: "Yahoo Mail makes it slow to clear out years of newsletters. MailClean groups your mail by sender so you can trash, archive or unsubscribe from hundreds of them at once — free, and from your own computer.",
  steps: [
    "Download MailClean for macOS, Windows or Linux.",
    "In your Yahoo account's security settings, generate an app password (MailClean shows the exact steps).",
    "In MailClean, add your Yahoo address and the app password, and let it scan your senders.",
    "Select the senders you don't need and click Trash, Archive or Unsubscribe.",
  ],
  extras: [
    ["Works around Yahoo's 10,000-email view", "Yahoo shows apps only the newest 10,000 emails per folder. MailClean rescans after each clean-up, so older mail comes into view."],
    ["Several accounts in one place", "Add Yahoo, Gmail, iCloud, AOL and other IMAP accounts side by side in one dashboard."],
  ],
  faq: [
    { q: "Does MailClean work with Yahoo Mail?", a: "Yes. It connects to Yahoo Mail over IMAP with an app password you create in your Yahoo account." },
    { q: "Does it read my Yahoo emails?", a: "No. Yahoo sends apps the whole header block, so MailClean picks out only the sender and unsubscribe link and discards the rest. Message text is never downloaded." },
    { q: "Can I undo a clean-up?", a: "Yes. Trash moves emails to Yahoo's Trash folder, and Archive just removes them from the inbox." },
    { q: "Is it free?", a: "Yes, free and open source, with no account or subscription." },
  ],
  screenshot: "/screenshots/senders-light.png",
};

export const metadata = providerMetadata(P);
export default function Page() { return <ProviderPage p={P} />; }
