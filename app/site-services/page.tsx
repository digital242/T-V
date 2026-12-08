import PageHeader from "@/components/PageHeader";
import RefSetBlock from "@/components/RefSetBlock";
import RfqBand from "@/components/RfqBand";
import { siteWork } from "@/data/products";
import { scopeOfWork, siteWorkText } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Site Erection & Maintenance | THERMODRAIN",
  description:
    "On-site manufacturing, erection of tanks, towers, ducts, headers and piping, plus annual maintenance contracts for FRP and dual laminate equipment.",
  path: "/site-services",
});

export default function SiteServicesPage() {
  return (
    <>
      <PageHeader crumbs={[{ href: "/site-services", label: "Site services" }]} title="Site work, erection & annual maintenance">
        <p className="lead">{siteWorkText}</p>
      </PageHeader>

      <section aria-labelledby="sw-title" className="wrap mt-20">
        <div className="mb-10 border-t border-navy pt-6">
          <h2 id="sw-title">On site</h2>
        </div>
        <RefSetBlock set={siteWork} showTitle={false} showTable={false} />
      </section>

      <section data-reveal aria-labelledby="scope-title" className="wrap grid-12 mt-24 mb-24 gap-y-8">
        <h2 id="scope-title" className="col-span-12 lg:col-span-4">
          Scope of work
        </h2>
        <ol className="col-span-12 grid grid-cols-1 gap-x-6 border-t border-navy sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          {scopeOfWork.map((s, i) => (
            <li key={s} className="flex gap-4 border-b border-rule py-3 text-[15px]">
              <span className="tnum w-6 shrink-0 font-semibold text-navy">{String(i + 1).padStart(2, "0")}</span>
              {s}
            </li>
          ))}
        </ol>
      </section>

      <RfqBand />
    </>
  );
}
