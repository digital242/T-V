import Breadcrumbs from "@/components/Breadcrumbs";
import RfqForm from "@/components/RfqForm";
import { contact, rfqLine } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Request for Quotation | THERMODRAIN Tanks & Vessels",
  description:
    "Send drawings and datasheets for FRP, dual laminate or fluoropolymer-lined tanks, vessels, piping, ducting or scrubbers. Our engineers respond with a design and quotation.",
  path: "/rfq",
});

const include = [
  "Drawings or datasheets (PDF, DWG, DXF, XLSX or JPG)",
  "Medium or chemical, with concentration",
  "Operating temperature and pressure",
  "Capacity, or diameter and height",
  "Preferred material of construction, if known",
  "Quantity and required date",
  "Site location, if erection is needed",
];

export default function RfqPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/rfq", label: "Request a quote" }]} />
      <div className="wrap grid-12 mt-8 mb-24 gap-y-14 lg:mt-12">
        <div className="col-span-12 lg:col-span-7">
          <h1>Request for quotation</h1>
          <p className="lead mt-5 measure text-grey">{rfqLine}</p>
          <div className="mt-12">
            <RfqForm />
          </div>
        </div>
        <aside className="col-span-12 lg:col-span-4 lg:col-start-9" aria-label="What to include and contact details">
          <div className="lg:sticky lg:top-28">
            <h2 className="text-[20px]">What to include</h2>
            <ul className="mt-5 border-t border-navy">
              {include.map((i) => (
                <li key={i} className="flex gap-3 border-b border-rule py-3 text-[15px]">
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className="mt-1.5 shrink-0 text-navy">
                    <path d="M1.5 7.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                  {i}
                </li>
              ))}
            </ul>
            <h2 className="mt-12 text-[20px]">Contact</h2>
            <dl className="mt-5 space-y-4 text-[15px]">
              <div>
                <dt className="label">Phone / WhatsApp</dt>
                <dd className="mt-1">
                  <a href={contact.phoneHref} className="prose-link">
                    {contact.phoneDisplay}
                  </a>
                  <span className="text-grey"> · </span>
                  <a href={contact.whatsappHref} className="prose-link" target="_blank" rel="noopener">
                    WhatsApp
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label">Email</dt>
                <dd className="mt-1">
                  <a href={`mailto:${contact.email}`} className="prose-link break-all">
                    {contact.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label">Office</dt>
                <dd className="mt-1 text-grey">
                  {contact.addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </>
  );
}
