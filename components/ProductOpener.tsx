import Img from "./Img";
import VtReady from "./VtReady";

const vt = { viewTransitionName: "product-hero" } as React.CSSProperties;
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
        <VtReady />
        <div data-vt-name style={vt}>
        <Img
          file={files[0]}
          alt={altForFile(product, files[0])}
          sizes="(max-width: 1288px) 100vw, 1240px"
          ratio="auto"
          priority
          className="h-[44vh] min-h-[260px] sm:h-[56vh] sm:min-h-[340px] sm:max-h-[640px]"
        />
        </div>
      </div>
    );
  }
  return (
    <div className="wrap mt-6 grid grid-cols-1 gap-[3px] sm:grid-cols-3">
      <VtReady />
      {files.map((f, i) => (
        <div key={f} data-vt-name={i === 0 ? "" : undefined} style={i === 0 ? vt : undefined} className={i > 0 ? "hidden sm:block" : ""}>
        <Img
          file={f}
          alt={altForFile(product, f)}
          sizes="(max-width: 640px) 100vw, 420px"
          ratio="auto"
          priority={i === 0}
          className="h-[44vh] min-h-[260px] sm:h-[56vh] sm:min-h-[340px] sm:max-h-[640px]"
        />
        </div>
      ))}
    </div>
  );
}
