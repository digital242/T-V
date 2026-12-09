import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 750, 828, 1080, 1200, 1440, 1920],
    imageSizes: [96, 160, 240, 320],
    minimumCacheTTL: 31536000,
  },
  experimental: {
    // Inline the (small) stylesheet into the HTML: no render-blocking CSS request.
    inlineCss: true,
    serverActions: { bodySizeLimit: "26mb" },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        // Point agents at the plain-text site summary and this page's Markdown version (RFC 8288).
        source: "/",
        headers: [
          {
            key: "Link",
            value:
              '</llms.txt>; rel="describedby"; type="text/plain", </md>; rel="alternate"; type="text/markdown", </.well-known/mcp/server-card.json>; rel="mcp-server-card"; type="application/json", </sitemap.xml>; rel="sitemap"; type="application/xml"',
          },
          { key: "Vary", value: "Accept" },
        ],
      },
      {
        source: "/:path((?!md|mcp|enquiry|_next|llms\\.txt|robots\\.txt|sitemap\\.xml|.*\\.).+)",
        headers: [
          { key: "Link", value: '</llms.txt>; rel="describedby"; type="text/plain", </md/:path>; rel="alternate"; type="text/markdown"' },
          { key: "Vary", value: "Accept" },
        ],
      },
      {
        // The brochure always downloads, even if the link is opened directly.
        source: "/downloads/thermodrain-process-systems-capabilities.pdf",
        headers: [{ key: "Content-Disposition", value: 'attachment; filename="THERMODRAIN-Process-Systems-Capabilities.pdf"' }],
      },
    ];
  },
};

export default nextConfig;
