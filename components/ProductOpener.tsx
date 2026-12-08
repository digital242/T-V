import Img from "./Img";
import { altFor, type Product } from "@/data/products";

function altForFile(p: Product, file: string) {
  for (const s of p.refSets) {
    const it = s.items.find((i) => i.image === file);
    if (it) return altFor(it);
  }
  return `${p.name}: project photo`;
}

/** Full-width opener: one wide photo, or a three-photo strip when the section has no wide image. */
export default function ProductOpener({ product }: { product: Product }) {
  const files = product.hero;
  if (files.length === 1) {
    return (
      <div className="wrap mt-6">
        <Img
          file={files[0]}
          alt={altForFile(product, files[0])}
          sizes="(max-width: 1288px) 100vw, 1240px"
          ratio="auto"
          priority
          className="h-[44vh] min-h-[260px] sm:h-[56vh] sm:min-h-[340px] sm:max-h-[640px]"
        />
      </div>
    );
  }
  return (
    <div className="wrap mt-6 grid grid-cols-1 gap-[3px] sm:grid-cols-3">
      {files.map((f, i) => (
        <Img
          key={f}
          file={f}
          alt={altForFile(product, f)}
          sizes="(max-width: 640px) 100vw, 420px"
          ratio="auto"
          priority={i === 0}
          className={`h-[44vh] min-h-[260px] sm:h-[56vh] sm:min-h-[340px] sm:max-h-[640px] ${i > 0 ? "hidden sm:block" : ""}`}
        />
      ))}
    </div>
  );
}
