import Link from "next/link";
import Img from "./Img";
import type { Product } from "@/data/products";

export default function ProductTile({
  product,
  lines = 1,
  cta = false,
  headingLevel = 3,
}: {
  product: Product;
  lines?: 1 | 2;
  cta?: boolean;
  headingLevel?: 2 | 3;
}) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <Img file={product.thumb} alt="" ratio="4/3" hover sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" />
      <div className="border-b border-rule pb-4 pt-4">
        <H className="text-[18px] transition-colors group-hover:text-ink">{product.name}</H>
        <p className={`mt-1.5 text-[14px] leading-relaxed text-grey ${lines === 1 ? "line-clamp-2 lg:line-clamp-1" : "line-clamp-2"}`}>{product.summary}</p>
        {cta && <span className="text-link mt-3 inline-block text-[14px]">View specifications</span>}
      </div>
    </Link>
  );
}
