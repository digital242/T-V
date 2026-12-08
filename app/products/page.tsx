import PageHeader from "@/components/PageHeader";
import ProductTile from "@/components/ProductTile";
import RfqBand from "@/components/RfqBand";
import { products } from "@/data/products";
import { materials, ourProducts, overview, scopeOfWork } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "FRP & Dual Laminate Products | THERMODRAIN",
  description:
    "Storage tanks, reaction vessels, mixer settlers, pipes, ducting, towers, scrubbers, fluoropolymer linings and coatings, gratings and filters in FRP and dual laminate.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHeader crumbs={[{ href: "/products", label: "Products" }]} title="Products">
        <p className="lead">{overview}</p>
      </PageHeader>

      <section aria-label="Product families" className="wrap mt-16 lg:mt-20">
        <ul data-reveal-stagger className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <li key={p.slug}>
              <ProductTile product={p} index={i + 1} lines={2} cta headingLevel={2} />
            </li>
          ))}
        </ul>
      </section>

      <section data-reveal aria-labelledby="moc-title" className="wrap grid-12 mt-28 gap-y-12">
        <div className="col-span-12 lg:col-span-7">
          <h2 id="moc-title" className="mb-8">
            Materials of construction
          </h2>
          <table className="spec-table">
            <caption className="sr-only">Materials of construction (MOC)</caption>
            <thead>
              <tr>
                <th scope="col">Material family</th>
                <th scope="col">Grades</th>
              </tr>
            </thead>
            <tbody>
              {materials.map((m) => (
                <tr key={m.group}>
                  <th scope="row" className="text-grey">
                    {m.group}
                  </th>
                  <td className="font-semibold text-ink">{m.items}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="col-span-12 lg:col-span-4 lg:col-start-9">
          <h2 className="mb-8">Scope of work</h2>
          <ol className="border-t border-navy">
            {scopeOfWork.map((s, i) => (
              <li key={s} className="flex gap-4 border-b border-rule py-3 text-[15px]">
                <span className="tnum w-6 shrink-0 font-semibold text-navy">{String(i + 1).padStart(2, "0")}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section data-reveal aria-labelledby="range-title" className="wrap mt-24 mb-24">
        <h2 id="range-title" className="mb-8">
          Our products
        </h2>
        <ul className="grid grid-cols-1 gap-x-6 border-t border-navy sm:grid-cols-2 lg:grid-cols-4">
          {ourProducts.map((p) => (
            <li key={p} className="border-b border-rule py-3 text-[15px]">
              {p}
            </li>
          ))}
        </ul>
      </section>

      <RfqBand />
    </>
  );
}
