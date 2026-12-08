import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import RfqBand from "@/components/RfqBand";
import { clientSheets, markets } from "@/data/site";
import { meta } from "@/lib/img";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Industries & Clients | THERMODRAIN Tanks & Vessels",
  description:
    "Corrosion-resistant FRP equipment for chlor-alkali, chemical, phosphoric, fertilizer, pharmaceutical, steel, pulp & paper, water treatment, solar and semiconductor.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHeader crumbs={[{ href: "/industries", label: "Industries" }]} title="Markets we serve" />

      <section data-reveal aria-label="Markets" className="wrap mt-12">
        <ul className="grid grid-cols-1 gap-x-6 border-t border-navy sm:grid-cols-2 lg:grid-cols-3">
          {markets.map((m) => (
            <li key={m} className="border-b border-rule py-3.5 text-[16px]">
              {m}
            </li>
          ))}
        </ul>
      </section>

      <section data-reveal aria-labelledby="clients-title" className="wrap mt-28 mb-24">
        <div className="border-t border-navy pt-6">
          <h2 id="clients-title">Our clients</h2>
        </div>
        <div className="mx-auto mt-10 max-w-[1100px] space-y-16">
          {clientSheets.map((c) => {
            const m = meta(c.file);
            return (
              <Image
                key={c.file}
                src={m.src}
                alt={c.alt}
                width={m.width}
                height={m.height}
                sizes="(max-width: 1148px) 100vw, 1100px"
                placeholder="blur"
                blurDataURL={m.blur}
                className="h-auto w-full"
              />
            );
          })}
        </div>
        <p className="caption mt-10">Logos are trademarks of their respective owners.</p>
      </section>

      <RfqBand />
    </>
  );
}
