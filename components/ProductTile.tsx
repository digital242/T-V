import TransitionLink from "./TransitionLink";
import Img from "./Img";
import type { Product } from "@/data/products";

export default function ProductTile({
  product,
  index,
  lines = 1,
  cta = false,
  headingLevel = 3,
}: {
  product: Product;
  /** Optional catalogue number shown as "01", "02" … */
  index?: number;
  lines?: 1 | 2;
  cta?: boolean;
  headingLevel?: 2 | 3;
}) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <TransitionLink href={`/products/${product.slug}`} data-cursor="Open" className="press group block">
      {/* Photo drifts slightly with the mouse (small parallax) and zooms a touch on hover. */}
      <div data-parallax data-vt="image" className="small relative overflow-hidden">
        <div className="parallax-layer">
          <Img file={product.thumb} alt="" ratio="4/3" hover sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" />
        </div>
        {/* Navy bar slides in along the bottom edge on hover. */}
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-navy transition-transform duration-300 ease-out group-hover:scale-x-100" />
      </div>
      <div className="border-b border-rule pb-4 pt-4">
        <div className="flex items-baseline gap-3">
          {index !== undefined && <span className="tnum text-[13px] font-semibold text-grey">{String(index).padStart(2, "0")}</span>}
          <H data-vt="title" className="text-[18px] transition-colors group-hover:text-ink">{product.name}</H>
          <span aria-hidden="true" className="tile-arrow ml-auto text-navy">
            →
          </span>
        </div>
        <p className={`mt-1.5 text-[14px] leading-relaxed text-grey ${index !== undefined ? "pl-[30px]" : ""} ${lines === 1 ? "line-clamp-2 lg:line-clamp-1" : "line-clamp-2"}`}>
          {product.summary}
        </p>
        {cta && <span className={`text-link mt-3 inline-block text-[14px] ${index !== undefined ? "ml-[30px]" : ""}`}>View specifications</span>}
      </div>
    </TransitionLink>
  );
}
