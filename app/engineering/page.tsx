import Image from "next/image";
import Img from "@/components/Img";
import PageHeader from "@/components/PageHeader";
import RfqBand from "@/components/RfqBand";
import { designStandardsText, fea, standards } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Engineering, Standards & FEA | THERMODRAIN",
  description:
    "FRP and dual laminate equipment designed to BS EN 13121, ASME RTP-1 and DIN 16965/16966, with DVS-certified welders and in-house FEA and CFD analysis.",
  path: "/engineering",
});

const feaAlts = [
  "FEA model of a storage tank, stress distribution",
  "FEA model of a storage tank with mesh",
  "FEA model, tank nozzle detail",
  "FEA model, tank support detail",
];

export default function EngineeringPage() {
  return (
    <>
      <PageHeader crumbs={[{ href: "/engineering", label: "Engineering" }]} title="Design standards, quality & certifications">
        <p>{designStandardsText}</p>
      </PageHeader>

      <section data-reveal id="standards" aria-labelledby="std-title" className="wrap mt-24 scroll-mt-28">
        <h2 id="std-title">Our in-house design team follows European, American &amp; German standards</h2>
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-3">
          {standards.map((s) => (
            <div key={s.region} className="border-t border-navy pt-4">
              <h3>{s.region}</h3>
              <ul className="tnum mt-4">
                {s.items.map((i) => (
                  <li key={i} className="border-b border-rule py-2.5 text-[15px]">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section data-reveal aria-labelledby="cert-title" className="wrap grid-12 mt-24 gap-y-8">
        <div className="col-span-12 lg:col-span-4">
          <h2 id="cert-title">Certifications</h2>
        </div>
        <ul className="col-span-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          <li className="border-t border-navy pt-4">
            <div className="flex h-24 items-center border border-rule bg-white px-6">
              <Image src="/images/cert_dvs-german-welding-society.png" alt="DVS German Welding Society" width={220} height={38} className="h-auto w-[220px]" />
            </div>
            <p className="mt-3 text-[15px]">DVS-certified manpower</p>
          </li>
          <li className="border-t border-navy pt-4">
            <div className="flex h-24 items-center border border-rule bg-white px-6">
              <Image src="/images/cert_wras.png" alt="WRAS, Water Regulations Advisory Scheme" width={150} height={57} className="h-auto w-[150px]" />
            </div>
            <p className="mt-3 text-[15px]">WRAS certification</p>
          </li>
        </ul>
      </section>

      <section data-reveal id="fea" aria-labelledby="fea-title" className="wrap mt-28 scroll-mt-28">
        <div className="border-t border-navy pt-6">
          <h2 id="fea-title">Finite element analysis (FEA)</h2>
        </div>
        <div className="grid-12 mt-10 gap-y-10">
          <div className="col-span-12 space-y-5 lg:col-span-6">
            <p className="lead">{fea.intro}</p>
            <p>{fea.meshing}</p>
            <h3 className="pt-4">Mesh generation</h3>
            <dl className="space-y-5">
              {fea.meshGeneration.map((m) => (
                <div key={m.title} className="border-t border-rule pt-4">
                  <dt className="font-semibold text-navy">{m.title}</dt>
                  <dd className="mt-1">{m.text}</dd>
                </div>
              ))}
            </dl>
            <h3 className="pt-4">Considerations &amp; analysis types</h3>
            <ul className="grid grid-cols-1 gap-x-6 border-t border-navy sm:grid-cols-2">
              {fea.analysisTypes.map((a) => (
                <li key={a} className="border-b border-rule py-2.5 text-[15px]">
                  {a}
                </li>
              ))}
            </ul>
            <p className="pt-4 font-medium text-navy">{fea.supportNote}</p>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <ul className="grid grid-cols-2 gap-4">
              {fea.images.map((f, i) => (
                <li key={f} className={i < 2 ? "col-span-2 sm:col-span-1 lg:col-span-2" : ""}>
                  <figure>
                    <Img file={f} alt={feaAlts[i]} fit="contain" frame sizes="(max-width: 1024px) 50vw, 480px" />
                    <figcaption className="caption mt-2">Fig. {String(i + 1).padStart(2, "0")}, FEA model</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
            <p className="caption mt-6 italic">{fea.tankNote}</p>
          </div>
        </div>
      </section>

      <div className="mt-28">
        <RfqBand />
      </div>
    </>
  );
}
