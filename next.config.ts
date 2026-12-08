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
        // The brochure always downloads, even if the link is opened directly.
        source: "/downloads/thermodrain-process-systems-capabilities.pdf",
        headers: [{ key: "Content-Disposition", value: 'attachment; filename="THERMODRAIN-Process-Systems-Capabilities.pdf"' }],
      },
    ];
  },
};

export default nextConfig;
