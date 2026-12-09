import Breadcrumbs from "@/components/Breadcrumbs";
import Img from "@/components/Img";
import RfqBand from "@/components/RfqBand";
import { aboutFacts, aboutText, brand, mission, vision } from "@/data/site";
import RollingNumber from "@/components/RollingNumber";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Us | THERMODRAIN Tanks & Vessels",
  description:
    "THERMODRAIN® is the composites brand of Thermoset Poly Products (I) Pvt. Ltd., fighting corrosion since 1967 with FRP tanks and vessels, now exporting to 10+ countries.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/about", label: "About us" }]} />
      <div className="wrap mt-6">
        <Img
          file="process-reaction-vessels_04_gum-reaction-vessel.jpg"
          alt="Gum reaction vessel, 150 m³, FRP, being lifted by crane"
          ratio="auto"
          priority
          sizes="(max-width: 1288px) 100vw, 1240px"
          position="50% 40%"
          className="h-[44vh] min-h-[260px] sm:h-[56vh] sm:max-h-[600px]"
        />
      </div>

      <header className="wrap grid-12 mt-10 gap-y-6 lg:mt-14">
        <div className="col-span-12 lg:col-span-4">
          <h1>About us</h1>
          <p className="caption mt-4">Fighting corrosion since 1967</p>
        </div>
        <div className="col-span-12 space-y-5 lg:col-span-7 lg:col-start-6 lg:pt-3">
          <p className="lead">{aboutText[0]}</p>
          <p>{aboutText[1]}</p>
          <p className="text-grey">{brand.positioning}</p>
        </div>
      </header>

      <section data-reveal aria-label="Facts" className="wrap mt-20">
        <dl className="grid grid-cols-2 border-y border-rule lg:grid-cols-4">
          {aboutFacts.map((f, i) => (
            <div key={f.label} className={`py-6 ${i % 2 === 1 ? "border-l border-rule pl-6" : ""} ${i === 2 ? "border-t border-rule lg:border-l lg:border-t-0 lg:pl-6" : ""} ${i === 3 ? "border-t lg:border-t-0" : ""}`}>
              <dt className="caption">{f.label}</dt>
              <dd className="tnum mt-1 text-[34px] font-semibold leading-none tracking-[-0.02em] text-navy">
                <RollingNumber value={f.value} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section data-reveal aria-label="Vision and mission" className="wrap grid-12 mt-24 mb-24 gap-y-12">
        <div className="col-span-12 border-t border-navy pt-6 md:col-span-6 lg:col-span-5">
          <h2>Vision</h2>
          <p className="mt-5">{vision}</p>
        </div>
        <div className="col-span-12 border-t border-navy pt-6 md:col-span-6 lg:col-span-5 lg:col-start-8">
          <h2>Mission</h2>
          <p className="mt-5">{mission}</p>
        </div>
      </section>

      <RfqBand />
    </>
  );
}
