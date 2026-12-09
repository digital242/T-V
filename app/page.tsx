import Link from "next/link";
import Img from "@/components/Img";
import ProductTile from "@/components/ProductTile";
import RfqBand from "@/components/RfqBand";
import { altFor, getProduct, products } from "@/data/products";
import { aboutFacts, credentials, fea, markets, siteWorkText } from "@/data/site";
import RollingNumber from "@/components/RollingNumber";
import DragCarousel from "@/components/DragCarousel";
import { homeLd, pageMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export const metadata = pageMeta({
  title: "FRP Tanks & Process Equipment | THERMODRAIN",
  description:
    "FRP, dual laminate and fluoropolymer-lined tanks, vessels, piping, ducting and scrubbers for corrosive industries. Designed to BS EN 13121 and ASME RTP-1.",
  path: "/",
});

// Six reference installations for the home page row
const highlights = [
  ["storage-tanks", "storage-tanks_05_hcl-storage-tank.jpg"],
  ["process-reaction-vessels", "process-reaction-vessels_04_gum-reaction-vessel.jpg"],
  ["mixer-settlers", "mixer-settlers_02_mixer-settler.jpg"],
  ["ducting", "ducting_07_duct.jpg"],
  ["scrubbing-systems", "scrubbing-system_05_hcl-so2-cl2-scrubber.jpg"],
  ["fluoropolymer-lining", "fluoropolymer-lining_07_column.jpg"],
].map(([slug, image]) => {
  const p = getProduct(slug)!;
  const item = p.refSets.flatMap((s) => s.items).find((i) => i.image === image)!;
  return { p, item };
});

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <section className="relative" aria-labelledby="hero-title">
        {/* Photo slowly settles from a slight zoom: calm, "camera finding focus". */}
        <div className="hero-settle h-[46vh] min-h-[280px] overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[70%]">
          {/* data-parallax: the photo drifts gently against the mouse (CursorFX + .parallax-layer). */}
          <div data-parallax className="relative h-full">
            <div className="parallax-layer">
              <Img
                file="storage-tanks_01_sodium-hypochlorite-tank.jpg"
                alt="Sodium hypochlorite tank, 100 m³, FRP, in the THERMODRAIN factory"
                sizes="(max-width: 1024px) 100vw, 70vw"
                ratio="auto"
                priority
                className="h-full"
                position="60% 50%"
              />
            </div>
            {/* Catalogue-style figure caption, matching the reference tables. */}
            <p className="hero-rise absolute bottom-0 right-0 hidden bg-white px-4 py-2.5 text-[12px] leading-tight text-ink sm:block" style={{ "--d": "600ms" } as React.CSSProperties}>
              <span className="tnum mr-2 font-semibold text-navy">Fig. 01</span>
              Sodium hypochlorite tank · 100 m³ · FRP
            </p>
          </div>
        </div>
        {/* The wrapper lets the mouse through (pointer-events-none) so the photo behind can react; the panel itself catches clicks. */}
        <div className="wrap pointer-events-none relative flex lg:min-h-[max(80vh,640px)] lg:items-end">
          <div className="pointer-events-auto -mt-10 w-full bg-white pr-0 pt-8 sm:-mt-16 sm:w-[88%] sm:pr-10 sm:pt-10 lg:mt-0 lg:w-[54%] lg:pb-0 lg:pr-14 lg:pt-12">
            {/* Text arrives in order: label, headline, subhead, buttons (--d = delay). */}
            <p className="label label-rule hero-rise">Tanks &amp; vessels</p>
            <h1 id="hero-title" className="hero-slide mt-5 lg:text-[52px]" style={{ "--d": "80ms" } as React.CSSProperties}>
              Corrosion-resistant process equipment, engineered to international standards.
            </h1>
            <p className="lead hero-rise mt-6 max-w-[54ch] text-grey" style={{ "--d": "220ms" } as React.CSSProperties}>
              FRP, dual laminate and fluoropolymer-lined tanks, vessels, piping, ducting and scrubbers for corrosive industries.
            </p>
            <div className="hero-rise mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 pb-2" style={{ "--d": "340ms" } as React.CSSProperties}>
              <Link href="/rfq" data-magnetic className="btn btn-primary">
                Request a quote
                <span aria-hidden="true" className="btn-arrow">→</span>
              </Link>
              <Link href="/products" className="text-link">
                View products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Credentials */}
      <section aria-label="Credentials" className="wrap mt-16 lg:mt-20">
        <ul data-reveal-stagger className="grid grid-cols-1 border-y border-rule sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map((c, i) => (
            <li
              key={c}
              className={`py-5 text-[15px] font-medium leading-snug text-navy sm:px-6 ${i > 0 ? "border-t border-rule sm:border-t-0" : ""} ${
                i % 2 === 1 ? "sm:border-l sm:border-rule" : "sm:pl-0"
              } ${i === 2 ? "lg:border-l lg:pl-6" : ""} ${i >= 2 ? "sm:border-t lg:border-t-0" : ""}`}
            >
              {c}
            </li>
          ))}
        </ul>
      </section>

      {/* 2b. Facts: the numbers roll into place when they scroll into view. */}
      <section aria-label="THERMODRAIN in numbers" className="wrap mt-16 lg:mt-20">
        <dl className="grid grid-cols-2 gap-y-8 lg:grid-cols-4">
          {aboutFacts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse border-l-2 border-yellow pl-5">
              <dt className="caption mt-2">{f.label}</dt>
              <dd className="tnum text-[40px] font-semibold leading-none tracking-[-0.02em] text-navy lg:text-[52px]">
                <RollingNumber value={f.value} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 3. Product families */}
      <section aria-labelledby="products-title" className="wrap mt-24 lg:mt-32">
        <div data-reveal className="grid-12 items-end gap-y-4">
          <h2 id="products-title" className="col-span-12 lg:col-span-6">
            Product families
          </h2>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8 lg:text-right">
            <Link href="/products" className="text-link">
              Materials and scope of work
            </Link>
          </div>
        </div>
        <ul data-reveal-stagger className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <li key={p.slug}>
              <ProductTile product={p} index={i + 1} />
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Engineering */}
      <section aria-labelledby="eng-title" className="wrap mt-24 lg:mt-32">
        <div className="grid-12 items-center gap-y-10">
          <div data-reveal className="col-span-12 md:col-span-5 lg:col-span-4 lg:col-start-2">
            <Img file={fea.images[0]} alt="FEA model of a storage tank showing stress distribution" fit="contain" frame sizes="(max-width: 768px) 100vw, 420px" className="mx-auto max-w-[485px]" />
            <p className="caption mt-2">Finite element model, storage tank</p>
          </div>
          <div data-reveal style={{ "--reveal-i": 2 } as React.CSSProperties} className="col-span-12 md:col-span-7 lg:col-span-6 lg:col-start-7">
            <p className="label label-rule">Engineering</p>
            <h2 id="eng-title" className="mt-4">
              Engineered before it is built
            </h2>
            <p className="mt-6 measure">{fea.intro}</p>
            <Link href="/engineering" className="text-link mt-8 inline-block">
              Design standards, FEA &amp; CFD
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Industries */}
      <section aria-labelledby="ind-title" className="mt-24 bg-panel py-20 lg:mt-32 lg:py-24">
        <div className="wrap grid-12 gap-y-10">
          <div data-reveal className="col-span-12 lg:col-span-4">
            <h2 id="ind-title">Markets we serve</h2>
            <Link href="/industries" className="text-link mt-6 inline-block">
              Industries and clients
            </Link>
          </div>
          <ul data-reveal-stagger className="col-span-12 grid grid-cols-1 gap-x-6 border-t border-navy sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {markets.map((m) => (
              <li key={m} className="border-b border-rule py-3 text-[15px]">
                {m}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Reference projects */}
      <section aria-labelledby="ref-title" className="mt-24 lg:mt-32">
        <div data-reveal className="wrap flex flex-wrap items-end justify-between gap-4">
          <h2 id="ref-title">Reference installations</h2>
          <Link href="/projects" className="text-link">
            See all projects
          </Link>
        </div>
        <div className="wrap mt-10">
          <DragCarousel
            tabIndex={0}
            data-reveal-stagger
            aria-label="Reference installations, scroll or drag horizontally"
            className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 [scrollbar-width:thin]"
          >
            {highlights.map(({ p, item }, i) => (
              <li key={item.image} className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-48px)/3)]">
                <figure>
                  <Link href={`/products/${p.slug}`} data-cursor="Open" className="group relative block">
                    <span className="fig-tag" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Img file={item.image} alt={altFor(item)} ratio="4/5" hover sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 400px" />
                  </Link>
                  <figcaption className="mt-3 text-[14px] leading-snug">
                    <span className="block font-semibold text-ink">{item.equipment}</span>
                    <span className="tnum mt-1 block text-grey">
                      {item.spec.split(" · ")[0]}
                      {item.moc !== "—" ? ` · ${item.moc}` : ""}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </DragCarousel>
        </div>
      </section>

      {/* 7. Site services */}
      <section aria-labelledby="site-title" className="wrap mt-20 lg:mt-28">
        <div className="relative grid-12">
          <div data-reveal className="col-span-12 lg:col-span-8">
            <Img file="site-work_05_duct-erection.jpg" alt="Duct erection on site" ratio="543/381" sizes="(max-width: 1024px) 100vw, 820px" />
          </div>
          <div data-reveal style={{ "--reveal-i": 2 } as React.CSSProperties} className="col-span-12 -mt-12 ml-6 bg-white pl-6 pt-8 sm:ml-16 lg:absolute lg:bottom-0 lg:right-0 lg:col-span-5 lg:ml-0 lg:mt-0 lg:w-[46%] lg:p-10 lg:pr-0">
            <p className="label label-rule">Site services</p>
            <h2 id="site-title" className="mt-4">
              Site work, erection &amp; annual maintenance
            </h2>
            <p className="mt-5 text-[15px]">{siteWorkText}</p>
            <Link href="/site-services" className="text-link mt-6 inline-block">
              Site work
            </Link>
          </div>
        </div>
      </section>

      <div className="mt-24 lg:mt-32">
        <RfqBand />
      </div>
      {homeLd.map((d) => (
        <JsonLd key={d["@type"] + ("name" in d ? d.name : "")} data={d} />
      ))}
    </>
  );
}
