import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";
import { brand, contact } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact | THERMODRAIN Tanks & Vessels",
  description:
    "Contact THERMODRAIN Tanks & Vessels, Nerul, Navi Mumbai. Phone and WhatsApp +91 70216 50820, email info@thermodraintanksandvessels.com.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader crumbs={[{ href: "/contact", label: "Contact" }]} title="Contact">
        <p className="lead">
          For a quotation, use the{" "}
          <Link href="/rfq" className="prose-link">
            request for quotation form
          </Link>{" "}
          and attach your drawings or datasheets.
        </p>
      </PageHeader>

      <div className="wrap grid-12 mt-16 gap-y-14">
        <section data-reveal aria-labelledby="office-title" className="col-span-12 lg:col-span-5">
          <h2 id="office-title" className="text-[22px]">
            Office
          </h2>
          <address className="mt-5 border-t border-navy pt-5 not-italic">
            <p className="font-semibold text-navy">{brand.name}</p>
            <p className="caption mb-3">{brand.parentLine}</p>
            {contact.addressLines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </address>
          <dl className="mt-8 space-y-0 border-t border-rule">
            <div className="flex flex-wrap justify-between gap-2 border-b border-rule py-3">
              <dt className="text-grey">Phone</dt>
              <dd>
                <a href={contact.phoneHref} className="prose-link font-semibold">
                  {contact.phoneDisplay}
                </a>
              </dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 border-b border-rule py-3">
              <dt className="text-grey">WhatsApp</dt>
              <dd>
                <a href={contact.whatsappHref} target="_blank" rel="noopener" className="prose-link font-semibold">
                  Chat on WhatsApp
                </a>
              </dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 border-b border-rule py-3">
              <dt className="text-grey">Email</dt>
              <dd>
                <a href={`mailto:${contact.email}`} className="prose-link break-all font-semibold">
                  {contact.email}
                </a>
              </dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 border-b border-rule py-3">
              <dt className="text-grey">Parent company</dt>
              <dd>
                <a href={contact.parentSite} target="_blank" rel="noopener" className="prose-link">
                  {contact.parentSiteDisplay}
                </a>
              </dd>
            </div>
          </dl>
        </section>

        <section data-reveal aria-labelledby="form-title" className="col-span-12 lg:col-span-6 lg:col-start-7">
          <h2 id="form-title" className="text-[22px]">
            Send a message
          </h2>
          <div className="mt-5 border-t border-navy pt-6">
            <ContactForm />
          </div>
        </section>
      </div>

      <section data-reveal aria-label="Map" className="wrap mt-20 mb-24">
        <div className="relative aspect-[4/3] w-full border border-rule bg-panel sm:aspect-[21/9]">
          <iframe
            title="Map: THERMODRAIN office, TTC-MIDC, Nerul, Navi Mumbai"
            src={`https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      </section>
    </>
  );
}
