import { pageMarkdown } from "@/lib/agent";
import { SITE_URL } from "@/data/site";

// Markdown version of a page: /md is the home page, /md/products/storage-tanks a product.
// middleware.ts also serves these for any page requested with "Accept: text/markdown".
export async function GET(_req: Request, { params }: { params: Promise<{ path?: string[] }> }) {
  const { path = [] } = await params;
  const page = "/" + path.join("/");
  const md = pageMarkdown(page);
  if (!md) return new Response("# Not found\n", { status: 404, headers: { "Content-Type": "text/markdown; charset=utf-8" } });
  return new Response(md + "\n", {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Location": `${SITE_URL}/md${page === "/" ? "" : page}`,
      Link: `<${SITE_URL}${page}>; rel="canonical"`,
      Vary: "Accept",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
