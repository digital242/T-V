"use client";

import { useEffect } from "react";

// WebMCP: offers in-browser AI agents a few tools for this site through
// navigator.modelContext. Browsers without WebMCP skip this entirely.
// The data comes from the Markdown pages under /md, so the page bundle stays small.

type ToolResult = { content: { type: "text"; text: string }[]; isError?: boolean };
type Tool = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: Record<string, boolean>;
  execute: (input: Record<string, unknown>) => Promise<ToolResult>;
};
type ModelContext = {
  registerTool?: (tool: Tool) => unknown;
  unregisterTool?: (name: string) => unknown;
  provideContext?: (ctx: { tools: Tool[] }) => unknown;
};

const ok = (text: string): ToolResult => ({ content: [{ type: "text", text }] });
const fail = (text: string): ToolResult => ({ content: [{ type: "text", text }], isError: true });

async function markdown(path: string) {
  const res = await fetch(`/md${path === "/" ? "" : path}`, { headers: { Accept: "text/markdown" } });
  return res.ok ? ok(await res.text()) : fail(`No page at ${path}.`);
}

const tools: Tool[] = [
  {
    name: "list_products",
    description: "List THERMODRAIN's corrosion-resistant process equipment product lines with a summary and link for each.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true },
    execute: () => markdown("/products"),
  },
  {
    name: "get_product",
    description: "Get details for one product line as Markdown. Use the slug from the product link, e.g. 'storage-tanks' or 'scrubbing-systems'.",
    inputSchema: { type: "object", properties: { slug: { type: "string", description: "Product slug" } }, required: ["slug"] },
    annotations: { readOnlyHint: true },
    execute: ({ slug }) => markdown(`/products/${encodeURIComponent(String(slug ?? ""))}`),
  },
  {
    name: "get_contact_details",
    description: "Get THERMODRAIN's office address, phone/WhatsApp number, email and the request-for-quotation link.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true },
    execute: () => markdown("/contact"),
  },
  {
    name: "send_contact_message",
    description:
      "Send a message to THERMODRAIN's sales team on the user's behalf, using the website contact form. Only call this when the user has asked to contact THERMODRAIN and has confirmed the message. For a quotation with drawings, send the user to /rfq instead.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", description: "The user's full name" },
        email: { type: "string", description: "The user's email address, for the reply" },
        company: { type: "string" },
        phone: { type: "string" },
        message: { type: "string", description: "The message to send" },
      },
      required: ["name", "email", "message"],
    },
    execute: async (input) => {
      const body = new FormData();
      for (const k of ["name", "email", "company", "phone", "message"]) if (input[k]) body.append(k, String(input[k]));
      const res = await fetch("/enquiry/contact", { method: "POST", body });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: Record<string, string> };
      if (data.ok) return ok("Message sent. THERMODRAIN will reply by email.");
      return fail(data.errors ? Object.values(data.errors).join(" ") : data.message || "The message could not be sent.");
    },
  },
];

export default function WebMcp() {
  useEffect(() => {
    const mc = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (!mc) return;
    try {
      if (mc.registerTool) {
        for (const t of tools) mc.registerTool(t);
        return () => {
          for (const t of tools) mc.unregisterTool?.(t.name);
        };
      }
      mc.provideContext?.({ tools });
    } catch {
      // An agent-facing extra: never let it break the page.
    }
  }, []);
  return null;
}
