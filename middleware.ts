import { NextResponse, type NextRequest } from "next/server";

// Agents that ask for Markdown ("Accept: text/markdown") get the /md version of the page
// instead of HTML. Browsers never send that, so they are unaffected.
export function middleware(req: NextRequest) {
  const accept = req.headers.get("accept") || "";
  if (!/text\/markdown/i.test(accept)) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = `/md${req.nextUrl.pathname === "/" ? "" : req.nextUrl.pathname}`;
  const res = NextResponse.rewrite(url);
  res.headers.set("Vary", "Accept");
  return res;
}

export const config = {
  // Pages only: not Next.js assets, files with an extension, the form endpoints or the agent routes themselves.
  matcher: ["/((?!_next/|md|mcp|enquiry/|.*\\.[a-z0-9]+$).*)"],
};
