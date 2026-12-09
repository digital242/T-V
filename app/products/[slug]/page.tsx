import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import KeyPoints from "@/components/KeyPoints";
import ProductOpener from "@/components/ProductOpener";
import ProductTile from "@/components/ProductTile";
import RefSetBlock from "@/components/RefSetBlock";
import RfqBand from "@/components/RfqBand";
import SetTabs from "@/components/SetTabs";
import SpecGrid from "@/components/SpecGrid";
import { getProduct, products } from "@/data/products";
import { SITE_URL } from "@/data/site";
import { pageMeta } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return pageMeta({ title: p.seoTitle, description: p.seoDescription, path: `/products/${p.slug}` });
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const multi = p.refSets.length > 1;

  return (
    <article>
      <Breadcrumbs
        items={[
          { href: "/products", label: "Products" },
          { href: `/products/${p.slug}`, label: p.name },
        ]}
      />
      <ProductOpener product={p} />

      <header data-reveal className="wrap grid-12 mt-10 gap-y-6 lg:mt-14">
        <h1 data-vt-name style={{ viewTransitionName: "product-title" }} className="col-span-12 lg:col-span-4">
          {p.name}
        </h1>
        <div className="col-span-12 space-y-4 lg:col-span-7 lg:col-start-6 lg:pt-3">
          {p.intro.map((t, i) => (
            <p key={i} className={i === 0 ? "lead" : ""}>
              {t}
            </p>
          ))}
        </div>
      </header>

      {p.spec && (
        <section data-reveal aria-labelledby="spec-title" className="wrap mt-20">
          <h2 id="spec-title" className="mb-8">
            General specification
          </h2>
          <SpecGrid items={p.spec} />
        </section>
      )}

      {p.points && (
        <section data-reveal aria-label={p.pointsTitle ?? "Key points"} className="wrap mt-20">
          <KeyPoints points={p.points} title={p.pointsTitle} />
          {p.afterPoints?.map((t, i) => (
            <p key={i} className="measure mt-8 text-grey">
              {t}
            </p>
          ))}
        </section>
      )}
      {!p.points &&
        p.afterPoints?.map((t, i) => (
          <p key={i} className="wrap measure mt-10 text-grey">
            {t}
          </p>
        ))}

      <section aria-labelledby="ref-title" className="wrap mt-24">
        <div className="border-t border-navy pt-6">
          <h2 id="ref-title">Reference installations</h2>
        </div>
        {/* Several sets: sticky tabs that follow the scroll. */}
        {multi && <SetTabs sets={p.refSets.map((s) => ({ id: s.id, title: s.title }))} />}
        <div className="mt-12 space-y-24">
          {p.refSets.map((set) => (
            <div key={set.id}>
              {(set.intro || set.points) && (
                <div className="mb-12">
                  {multi && (
                    <h3 id={`set-${set.id}`} className="mb-6 scroll-mt-36">
                      {set.title}
                    </h3>
                  )}
                  {set.intro?.map((t, i) => (
                    <p key={i} className="measure mb-8">
                      {t}
                    </p>
                  ))}
                  {set.points && <KeyPoints points={set.points} title={set.pointsTitle} />}
                </div>
              )}
              <RefSetBlock set={set} showTitle={multi && !(set.intro || set.points)} />
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="related-title" className="wrap mt-28 mb-24">
        <h2 id="related-title" className="mb-10">
          Related products
        </h2>
        <ul data-reveal-stagger className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-3">
          {p.related.map((r) => {
            const rp = getProduct(r)!;
            return (
              <li key={r}>
                <ProductTile product={rp} lines={2} />
              </li>
            );
          })}
        </ul>
      </section>

      <RfqBand product={p.slug} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.name,
          description: p.intro[0],
          image: [`${SITE_URL}/images/${p.hero[0]}`, `${SITE_URL}/images/${p.thumb}`],
          brand: { "@type": "Brand", name: "THERMODRAIN" },
          material: p.material,
          category: "Corrosion-resistant process equipment",
          url: `${SITE_URL}/products/${p.slug}`,
          manufacturer: { "@id": `${SITE_URL}/#organization` },
        }}
      />
    </article>
  );
}
