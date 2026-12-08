import PageHeader from "@/components/PageHeader";
import KeyPoints from "@/components/KeyPoints";
import RefSetBlock from "@/components/RefSetBlock";
import RfqBand from "@/components/RfqBand";
import { emerging } from "@/data/products";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Solar & Semiconductor | THERMODRAIN Tanks & Vessels",
  description:
    "FRP and dual laminate equipment for the solar and semiconductor industries: chemical storage, fume handling, process tanks, piping and ducts.",
  path: "/emerging-markets",
});

export default function EmergingMarketsPage() {
  return (
    <>
      <PageHeader crumbs={[{ href: "/emerging-markets", label: "Emerging markets" }]} title="Solar & semi conductor" />
      <section data-reveal aria-label="Applications" className="wrap mt-12">
        <KeyPoints points={emerging.points} />
      </section>
      <section aria-labelledby="em-ref" className="wrap mt-24 mb-24">
        <div className="mb-10 border-t border-navy pt-6">
          <h2 id="em-ref">Supplied equipment</h2>
        </div>
        <RefSetBlock set={emerging.set} showTitle={false} />
      </section>
      <RfqBand />
    </>
  );
}
