import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { brand, contact } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy | THERMODRAIN Tanks & Vessels",
  description: "How THERMODRAIN Tanks & Vessels uses the details you send through the website's enquiry and quotation forms.",
  path: "/privacy",
});

const sections: [string, string][] = [
  [
    "What we collect",
    "When you use the contact or request-for-quotation form we receive what you enter: your name, company, email address, phone number, your message and any drawings or datasheets you attach.",
  ],
  [
    "How we use it",
    "We use these details only to answer your enquiry, prepare a design and quotation, and follow up on it. We do not sell them or use them for unrelated marketing.",
  ],
  [
    "Who sees it",
    `Your enquiry is emailed to our sales and engineering team at ${contact.email}. Our website and email are hosted by our hosting provider, which processes the data on our behalf.`,
  ],
  [
    "How long we keep it",
    "We keep enquiries for as long as needed to handle them and for our business records, then delete them.",
  ],
  [
    "Your choices",
    `You can ask us to see, correct or delete the details you have sent by emailing ${contact.email}.`,
  ],
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader crumbs={[{ href: "/privacy", label: "Privacy" }]} title="Privacy notice" />
      <div className="wrap mt-12 max-w-[72ch] space-y-10">
        <p>
          This notice explains how {brand.parent} handles personal details sent through this website. See also our{" "}
          <Link className="prose-link" href="/terms">terms of use</Link>.
        </p>
        {sections.map(([h, t]) => (
          <section key={h}>
            <h2 className="text-[22px]">{h}</h2>
            <p className="mt-3">{t}</p>
          </section>
        ))}
      </div>
    </>
  );
}
