import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // WebP delivery (2026-12-27): next/image serves WebP where the browser
  // accepts it; the committed JPEG originals remain the fallback source.
  images: {
    formats: ["image/webp"],
  },
  // cacheComponents is intentionally off: this catalogue site uses the
  // classic static/dynamic model (static book pages, dynamic search),
  // which keeps `searchParams` pagination simple and predictable.
  async headers() {
    return [
      {
        // Item illustrations are static files that only change when we
        // replace them and redeploy; a long cache stops repeat visitors
        // and crawlers re-downloading ~87 MB of JPGs.
        // (2026-12-18 furnishing batch: previously max-age=0.)
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Best-practices batch 2026-12-24: clickjacking + unused
          // device APIs off. No CSP: AdSense/GA need careful allowlists
          // and review is pending — revisit after approval.
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
