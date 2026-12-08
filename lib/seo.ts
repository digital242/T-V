import type { Metadata } from "next";
import { SITE_URL, brand, contact } from "@/data/site";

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
};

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
