import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { brand, contact } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Terms of use | THERMODRAIN Tanks & Vessels",
  description: "Terms for using the THERMODRAIN Tanks & Vessels website, its content and its enquiry forms.",
  path: "/terms",
});

const sections: [string, string][] = [
  [
    "About this website",
    `This website is operated by ${brand.parent} (“we”, “us”) for its ${brand.name} division. By using it you agree to these terms.`,
  ],
  [
    "Information on this site",
    "Product descriptions, specifications, photographs and reference installations are for general information. Every installation is designed for its own application, so a design and quotation from our engineering team is the only binding description of what we will supply.",
  ],
  [
    "Quotations and orders",
    "Submitting an enquiry or request for quotation does not create a contract. Quotations and orders are governed by the terms stated in our written quotation and order acknowledgement.",
  ],
  [
    "Intellectual property",
    `The text, photographs, drawings, logos and the brochure on this site belong to ${brand.parent} or are used with permission. THERMODRAIN® is a registered trademark. You may view and share pages for evaluating our products; any other copying or reuse needs our written permission.`,
  ],
  [
    "Use by automated agents",
    "Search engines and AI assistants may read and quote this site to answer questions about our products, as stated in our robots.txt. Using the content to train AI models is not permitted. Do not submit automated or bulk enquiries.",
  ],
  [
    "Liability",
    "We take care to keep this site accurate and available but do not guarantee that it is error-free or uninterrupted. To the extent the law allows, we are not liable for loss arising from use of the site.",
  ],
  ["Governing law", "These terms are governed by the laws of India. The courts at Mumbai have jurisdiction."],
];

export default function TermsPage() {
  return (
    <>
      <PageHeader crumbs={[{ href: "/terms", label: "Terms of use" }]} title="Terms of use" />
      <div className="wrap mt-12 max-w-[72ch] space-y-10">
        {sections.map(([h, t]) => (
          <section key={h}>
            <h2 className="text-[22px]">{h}</h2>
            <p className="mt-3">{t}</p>
          </section>
        ))}
        <section>
          <h2 className="text-[22px]">Contact</h2>
          <p className="mt-3">
            Questions about these terms: <a className="prose-link" href={`mailto:${contact.email}`}>{contact.email}</a>. See also our{" "}
            <Link className="prose-link" href="/privacy">privacy notice</Link>.
          </p>
        </section>
      </div>
    </>
  );
}
