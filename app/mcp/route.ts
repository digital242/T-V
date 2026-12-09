// A small, read-only MCP server (Streamable HTTP transport, stateless, JSON responses).
// Agents can list products, read a product or page as Markdown, and get contact details.
// It cannot send anything: enquiries still go through the website forms.
import { NextResponse } from "next/server";
import { products } from "@/data/products";
import { contactMarkdown, pageMarkdown, productMarkdown } from "@/lib/agent";
import { SITE_URL, brand } from "@/data/site";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const PROTOCOL = "2025-06-18";
const SERVER_INFO = { name: "thermodrain-tanks-vessels", title: brand.plainName, version: "1.0.0" };

const tools = [
  {
    name: "list_products",
    title: "List products",
    description: "List THERMODRAIN's corrosion-resistant process equipment product lines (FRP, dual laminate, fluoropolymer) with a one-line summary and slug for each.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "get_product",
    title: "Get product details",
    description: "Get full details for one product line as Markdown: description, specification, highlights and reference installations.",
    inputSchema: {
      type: "object",
      properties: { slug: { type: "string", enum: products.map((p) => p.slug), description: "Product slug from list_products" } },
      required: ["slug"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "get_page",
    title: "Get page",
    description: "Get a page of thermodraintanksandvessels.com as Markdown, e.g. '/', '/about', '/engineering', '/site-services', '/industries', '/contact', '/rfq'.",
    inputSchema: {
      type: "object",
      properties: { path: { type: "string", description: "Site path starting with /" } },
      required: ["path"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "get_contact_details",
    title: "Get contact details",
    description: "Office address, phone/WhatsApp, email and the request-for-quotation link.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
];

type Rpc = { jsonrpc?: string; id?: string | number | null; method?: string; params?: Record<string, unknown> };

const text = (t: string, isError = false) => ({ content: [{ type: "text", text: t }], ...(isError ? { isError: true } : {}) });

function callTool(name: string, args: Record<string, unknown>) {
  switch (name) {
    case "list_products":
      return text(products.map((p) => `- ${p.name} (slug: ${p.slug}): ${p.summary} ${SITE_URL}/products/${p.slug}`).join("\n"));
    case "get_product": {
      const md = productMarkdown(String(args.slug ?? ""));
      return md ? text(md) : text(`Unknown product slug. Use one of: ${products.map((p) => p.slug).join(", ")}`, true);
    }
    case "get_page": {
      const md = pageMarkdown(String(args.path ?? "/"));
      return md ? text(md) : text("No such page. Try /, /products, /about, /engineering, /site-services, /industries, /contact or /rfq.", true);
    }
    case "get_contact_details":
      return text(contactMarkdown());
    default:
      return null;
  }
}

function handle(msg: Rpc) {
  const ok = (result: unknown) => ({ jsonrpc: "2.0", id: msg.id ?? null, result });
  const fail = (code: number, message: string) => ({ jsonrpc: "2.0", id: msg.id ?? null, error: { code, message } });
  if (msg.id === undefined) return null; // notification: no response
  switch (msg.method) {
    case "initialize":
      return ok({
        protocolVersion: PROTOCOL,
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER_INFO,
        instructions: `Read-only information about ${brand.plainName}: products, engineering, services and contact details. To request a quotation, send the user to ${SITE_URL}/rfq.`,
      });
    case "ping":
      return ok({});
    case "tools/list":
      return ok({ tools });
    case "tools/call": {
      const name = String(msg.params?.name ?? "");
      const result = callTool(name, (msg.params?.arguments as Record<string, unknown>) ?? {});
      return result ? ok(result) : fail(-32602, `Unknown tool: ${name}`);
    }
    default:
      return fail(-32601, `Method not found: ${msg.method}`);
  }
}

export async function POST(req: Request) {
  if (!rateLimit(`mcp:${clientIp(req)}`, 120)) {
    return NextResponse.json({ jsonrpc: "2.0", id: null, error: { code: -32000, message: "Too many requests" } }, { status: 429 });
  }
  const body = (await req.json().catch(() => undefined)) as Rpc | Rpc[] | undefined;
  if (!body || typeof body !== "object") {
    return NextResponse.json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, { status: 400 });
  }
  const replies = (Array.isArray(body) ? body : [body]).map(handle).filter(Boolean);
  if (!replies.length) return new Response(null, { status: 202 });
  return NextResponse.json(Array.isArray(body) ? replies : replies[0], { headers: { "MCP-Protocol-Version": PROTOCOL } });
}

// Stateless server: no server-initiated stream and no sessions to end.
export function GET() {
  return new Response("Method Not Allowed. POST JSON-RPC requests to this endpoint.", { status: 405, headers: { Allow: "POST" } });
}
export function DELETE() {
  return new Response(null, { status: 405, headers: { Allow: "POST" } });
}
