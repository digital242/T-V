import type { Metadata } from "next";
import { SITE_URL, brand, contact, sameAs, scopeOfWork, siteWorkText } from "@/data/site";
import { products } from "@/data/products";

export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  if (process.env.NODE_ENV !== "production") {
    if (title.length > 60) console.warn(`[seo] title > 60 chars (${title.length}): ${title}`);
    if (description.length > 155) console.warn(`[seo] description > 155 chars (${description.length}): ${path}`);
  }
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: brand.plainName,
      title,
      description,
      url: `${SITE_URL}${path}`,
      locale: "en_IN",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: brand.plainName,
  url: SITE_URL,
  logo: `${SITE_URL}/images/brand_logo-thermodrain-process-systems_navy.png`,
  email: contact.email,
  telephone: "+91-70216-50820",
  address: {
    "@type": "PostalAddress",
    streetAddress: contact.address.street,
    addressLocality: contact.address.locality,
    addressRegion: contact.address.region,
    postalCode: contact.address.postalCode,
    addressCountry: contact.address.country,
  },
  parentOrganization: { "@type": "Organization", name: brand.parent, url: contact.parentSite },
  sameAs,
  foundingDate: "1967",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: "+91-70216-50820",
    email: contact.email,
    areaServed: "Worldwide",
    availableLanguage: ["en"],
  },
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: brand.plainName,
  url: SITE_URL,
  inLanguage: "en-IN",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

/** Home page: the product range, the services and common questions, each as its own schema type. */
export const homeLd = [
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Products",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: p.name,
        description: p.summary,
        url: `${SITE_URL}/products/${p.slug}`,
        image: `${SITE_URL}/images/${p.thumb}`,
        material: p.material,
        brand: { "@type": "Brand", name: "THERMODRAIN" },
        manufacturer: { "@id": `${SITE_URL}/#organization` },
      },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "FEA & CFD engineering analysis",
    serviceType: "Engineering analysis",
    description: `Design and engineering for corrosion-resistant process equipment: ${scopeOfWork.join(", ")}.`,
    url: `${SITE_URL}/engineering`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: "Worldwide",
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Site erection & maintenance",
    serviceType: "Installation and annual maintenance",
    description: siteWorkText,
    url: `${SITE_URL}/site-services`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: "Worldwide",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        q: "What does THERMODRAIN Tanks & Vessels make?",
        a: `FRP, dual laminate and fluoropolymer-lined process equipment for corrosive industries: ${products.map((p) => p.name.toLowerCase()).join(", ")}.`,
      },
      {
        q: "Which design standards do you follow?",
        a: "Equipment is designed to BS EN 13121, ASME RTP-1 and DIN standards, with DVS-certified welding manpower and in-house FEA and CFD analysis.",
      },
      { q: "Do you install and maintain equipment on site?", a: siteWorkText },
      {
        q: "How do I request a quotation?",
        a: `Use the request for quotation form at ${SITE_URL}/rfq to share drawings, media, temperature and pressure, or email ${contact.email}.`,
      },
      { q: "How long has THERMODRAIN been in business?", a: "THERMODRAIN has been fighting corrosion since 1967." },
    ].map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  },
];

export const localBusinessLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#nerul-office`,
  name: `${brand.plainName}, Nerul office`,
  image: `${SITE_URL}/images/storage-tanks_01_sodium-hypochlorite-tank.jpg`,
  url: `${SITE_URL}/contact`,
  email: contact.email,
  telephone: "+91-70216-50820",
  address: organizationLd.address,
  parentOrganization: { "@id": `${SITE_URL}/#organization` },
};
