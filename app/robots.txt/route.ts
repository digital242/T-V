import { SITE_URL } from "@/data/site";

export const dynamic = "force-static";

// Written by hand (not MetadataRoute.Robots) so it can carry a Content-Signal line
// (contentsignals.org): search and AI answers may use the content, model training may not.
export function GET() {
  const body = [
    "User-agent: *",
    "Content-Signal: search=yes, ai-input=yes, ai-train=no",
    "Allow: /",
    "Disallow: /enquiry/",
    "",
    `Host: ${SITE_URL}`,
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
