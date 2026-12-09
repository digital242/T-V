// Plain-text and Markdown views of the site for AI agents: /llms.txt, the
// Markdown alternates under /md, and the /mcp server. Built from the same data
// as the pages, so they never drift apart.
import { emerging, getProduct, products } from "@/data/products";
import {
  SITE_URL,
  aboutFacts,
  aboutText,
  brand,
  brochureHref,
  contact,
  credentials,
  markets,
  materials,
  mission,
  overview,
  rfqLine,
  scopeOfWork,
  siteWorkText,
  standards,
  vision,
} from "@/data/site";

const u = (p: string) => `${SITE_URL}${p}`;

/** Pages that have a Markdown alternate, with a one-line description each. */
export const agentPages: { path: string; title: string; about: string }[] = [
  { path: "/", title: "Home", about: "Who we are, product range, markets and credentials" },
  { path: "/products", title: "Products", about: "All twelve product lines" },
  { path: "/engineering", title: "Engineering", about: "Design standards, materials, FEA and CFD analysis" },
  { path: "/site-services", title: "Site services", about: "Site erection, piping and ducting installation, annual maintenance" },
  { path: "/industries", title: "Industries", about: "Markets served" },
  { path: "/emerging-markets", title: "Solar & semiconductor", about: "Equipment for solar and semiconductor plants" },
  { path: "/about", title: "About us", about: "History since 1967, vision and mission" },
  { path: "/contact", title: "Contact", about: "Office address, phone, WhatsApp and email" },
  { path: "/rfq", title: "Request a quote", about: "What to send for a design and quotation" },
  { path: "/terms", title: "Terms of use", about: "Terms for using this website" },
  { path: "/privacy", title: "Privacy", about: "How enquiry details are used" },
];

export function contactMarkdown() {
  return [
    "## Contact",
    "",
    ...contact.addressLines.map((l) => `${l}  `),
    "",
    `- Phone and WhatsApp: ${contact.phoneDisplay}`,
    `- Email: ${contact.email}`,
    `- Request a quote: ${u("/rfq")}`,
    `- Capabilities brochure (PDF): ${u(brochureHref)}`,
  ].join("\n");
}

export function productMarkdown(slug: string) {
  const p = getProduct(slug);
  if (!p) return null;
  const lines = [`# ${p.name}`, "", `Source: ${u(`/products/${p.slug}`)}`, "", ...p.intro.flatMap((t) => [t, ""])];
  if (p.spec?.length) lines.push("## Specification", "", ...p.spec.map((s) => `- **${s.label}:** ${s.value}`), "");
  if (p.points?.length) {
    lines.push(`## ${p.pointsTitle || "Highlights"}`, "", ...p.points.map((pt) => `- ${pt.title ? `**${pt.title}:** ` : ""}${pt.text}`), "");
  }
  if (p.afterPoints?.length) lines.push(...p.afterPoints.flatMap((t) => [t, ""]));
  for (const set of p.refSets) {
    lines.push(`## ${set.title}`, "", "| Equipment | Specification | Material |", "| --- | --- | --- |");
    lines.push(...set.items.map((i) => `| ${i.equipment} | ${i.spec} | ${i.moc} |`), "");
  }
  lines.push(`Material: ${p.material}`, "", `To request a quotation for ${p.name.toLowerCase()}: ${u(`/rfq?product=${p.slug}`)}`, "", contactMarkdown());
  return lines.join("\n");
}

function productList() {
  return products.map((p) => `- [${p.name}](${u(`/products/${p.slug}`)}): ${p.summary}`).join("\n");
}

const header = (title: string, path: string) => [`# ${title}`, "", `Source: ${u(path)}`, ""].join("\n");

/** Markdown for a site path, or null when there is none. */
export function pageMarkdown(path: string): string | null {
  const clean = ("/" + path.replace(/^\/+|\/+$/g, "")).replace(/^\/$/, "/");
  if (clean.startsWith("/products/")) return productMarkdown(clean.slice("/products/".length));
  switch (clean) {
    case "/":
      return [
        header(brand.plainName, "/"),
        `> ${brand.positioning} ${brand.parentLine}`,
        "",
        overview,
        "",
        "## Products",
        "",
        productList(),
        "",
        "## Credentials",
        "",
        ...credentials.map((c) => `- ${c}`),
        "",
        "## Markets",
        "",
        markets.join(", "),
        "",
        contactMarkdown(),
      ].join("\n");
    case "/products":
      return [header("Products", "/products"), productList(), "", contactMarkdown()].join("\n");
    case "/engineering":
      return [
        header("Engineering", "/engineering"),
        "## Design standards",
        "",
        ...standards.map((s) => `- **${s.region}:** ${s.items.join(", ")}`),
        "",
        "## Materials",
        "",
        ...materials.map((m) => `- **${m.group}:** ${m.items}`),
        "",
        "## Scope of work",
        "",
        ...scopeOfWork.map((s) => `- ${s}`),
        "",
        "In-house Finite Element Analysis (FEA) and Computational Fluid Dynamics (CFD) analysis.",
        "",
        contactMarkdown(),
      ].join("\n");
    case "/site-services":
      return [header("Site services", "/site-services"), siteWorkText, "", contactMarkdown()].join("\n");
    case "/industries":
      return [header("Industries", "/industries"), ...markets.map((m) => `- ${m}`), "", contactMarkdown()].join("\n");
    case "/emerging-markets":
      return [
        header(emerging.title, "/emerging-markets"),
        ...emerging.points.map((p) => `- **${p.title}:** ${p.text}`),
        "",
        contactMarkdown(),
      ].join("\n");
    case "/about":
      return [
        header("About us", "/about"),
        ...aboutText.flatMap((t) => [t, ""]),
        ...aboutFacts.map((f) => `- **${f.label}:** ${f.value}`),
        "",
        "## Vision",
        "",
        vision,
        "",
        "## Mission",
        "",
        mission,
        "",
        contactMarkdown(),
      ].join("\n");
    case "/contact":
      return [header("Contact", "/contact"), contactMarkdown()].join("\n");
    case "/rfq":
      return [
        header("Request a quote", "/rfq"),
        rfqLine,
        "",
        `Use the form at ${u("/rfq")} to attach drawings and datasheets, or email ${contact.email}.`,
        "",
        contactMarkdown(),
      ].join("\n");
    case "/terms":
    case "/privacy":
      return [header(clean === "/terms" ? "Terms of use" : "Privacy", clean), `Read the full text at ${u(clean)}.`].join("\n");
    default:
      return null;
  }
}

export function llmsTxt() {
  return [
    `# ${brand.plainName}`,
    "",
    `> ${brand.positioning} FRP, dual laminate and fluoropolymer-lined tanks, vessels, piping, ducting and scrubbers for corrosive industries, designed to BS EN 13121 and ASME RTP-1. ${brand.parentLine}`,
    "",
    "Every page below is also available as Markdown: request it with `Accept: text/markdown`, or open the /md link.",
    "",
    "## Pages",
    "",
    ...agentPages.map((p) => `- [${p.title}](${u(p.path)}): ${p.about} (Markdown: ${u(`/md${p.path === "/" ? "" : p.path}`)})`),
    "",
    "## Products",
    "",
    ...products.map((p) => `- [${p.name}](${u(`/products/${p.slug}`)}): ${p.summary} (Markdown: ${u(`/md/products/${p.slug}`)})`),
    "",
    "## For agents",
    "",
    `- MCP server (Streamable HTTP, read-only): ${u("/mcp")}`,
    `- MCP server card: ${u("/.well-known/mcp/server-card.json")}`,
    `- Sitemap: ${u("/sitemap.xml")}`,
    "",
    "## Optional",
    "",
    `- [Capabilities brochure (PDF)](${u(brochureHref)})`,
    `- [Parent company](${contact.parentSite})`,
    "",
    contactMarkdown(),
    "",
  ].join("\n");
}
