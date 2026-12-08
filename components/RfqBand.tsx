import Link from "next/link";
import { rfqLine } from "@/data/site";

export default function RfqBand({ product }: { product?: string }) {
  const href = product ? `/rfq?product=${encodeURIComponent(product)}` : "/rfq";
  return (
    <section aria-labelledby="rfq-band" className="bg-navy text-white">
      <div className="wrap grid-12 items-end gap-y-8 py-20 lg:py-24">
        <div data-reveal className="col-span-12 lg:col-span-7">
          <span aria-hidden="true" className="mb-6 block h-[2px] w-12 bg-yellow" />
          <h2 id="rfq-band" className="text-white">
            Send us your datasheet
          </h2>
          <p className="lead mt-4 max-w-[56ch] text-white/85">{rfqLine}</p>
        </div>
        <div data-reveal style={{ "--reveal-i": 2 } as React.CSSProperties} className="col-span-12 lg:col-span-4 lg:col-start-9 lg:justify-self-end">
          <Link href={href} data-magnetic className="btn btn-light">
            Request a quote
            <span aria-hidden="true" className="btn-arrow">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
