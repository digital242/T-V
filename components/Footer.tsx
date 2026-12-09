import Link from "next/link";
import Image from "next/image";
import Logo from "./Logo";
import { products } from "@/data/products";
import { brand, brochureFileName, brochureHref, contact } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy text-white">
      <div className="wrap pb-10 pt-16">
        <div className="grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-3">
            <Logo tone="white" width={176} />
            <p className="mt-6 max-w-[28ch] text-[15px] text-white/80">{brand.positioning}</p>
            <ul className="mt-8 flex flex-wrap gap-3" aria-label="Certifications">
              <li className="flex h-14 items-center bg-white px-3">
                <Image src="/images/cert_dvs-german-welding-society.png" alt="DVS German Welding Society" width={150} height={26} className="h-auto w-[150px]" />
              </li>
              <li className="flex h-14 items-center bg-white px-3">
                <Image src="/images/cert_wras.png" alt="WRAS, Water Regulations Advisory Scheme" width={84} height={32} className="h-auto w-[84px]" />
              </li>
            </ul>
          </div>

          <nav aria-label="Products" className="col-span-12 sm:col-span-6 lg:col-span-3">
            <h2 className="text-[13px] font-semibold tracking-normal text-white">Products</h2>
            <ul className="mt-4 space-y-2 text-[14px] text-white/80">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}`} className="hover:text-white hover:underline">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-12 grid grid-cols-2 gap-6 sm:col-span-6 lg:col-span-3 lg:grid-cols-1">
            <nav aria-label="Company">
              <h2 className="text-[13px] font-semibold tracking-normal text-white">Company</h2>
              <ul className="mt-4 space-y-2 text-[14px] text-white/80">
                {[
                  ["/about", "About us"],
                  ["/engineering", "Engineering"],
                  ["/industries", "Industries"],
                  ["/projects", "Projects"],
                  ["/emerging-markets", "Solar & semiconductor"],
                ].map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="hover:text-white hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Services">
              <h2 className="text-[13px] font-semibold tracking-normal text-white">Services</h2>
              <ul className="mt-4 space-y-2 text-[14px] text-white/80">
                {[
                  ["/engineering#fea", "FEA & CFD analysis"],
                  ["/engineering#standards", "Design standards"],
                  ["/site-services", "Site erection & maintenance"],
                  ["/rfq", "Request a quote"],
                ].map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="hover:text-white hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a href={brochureHref} download={brochureFileName} data-track="download_brochure" className="hover:text-white hover:underline">
                    Download brochure (PDF)
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <div className="col-span-12 lg:col-span-3">
            <h2 className="text-[13px] font-semibold tracking-normal text-white">Contact</h2>
            <address className="mt-4 text-[14px] not-italic leading-relaxed text-white/80">
              {contact.addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <ul className="mt-4 space-y-2 text-[14px]">
              <li>
                <a href={contact.phoneHref} className="text-white hover:underline">
                  {contact.phoneDisplay}
                </a>
                <span className="text-white/60"> · </span>
                <a href={contact.whatsappHref} className="text-white hover:underline" rel="noopener" target="_blank">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="break-all text-white hover:underline">
                  {contact.email}
                </a>
              </li>
              <li>
                <a href={contact.parentSite} className="text-white/80 hover:text-white hover:underline" rel="noopener" target="_blank">
                  {contact.parentSiteDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/20 pt-6 text-[13px] text-white/70 sm:flex-row sm:justify-between">
          <p>
            {brand.parentLine}
            <span aria-hidden="true"> · </span>
            <Link href="/terms" className="hover:text-white hover:underline">
              Terms of use
            </Link>
            <span aria-hidden="true"> · </span>
            <Link href="/privacy" className="hover:text-white hover:underline">
              Privacy
            </Link>
          </p>
          <p>© {year} {brand.parent} THERMODRAIN® is a registered trademark.</p>
        </div>
      </div>
    </footer>
  );
}
