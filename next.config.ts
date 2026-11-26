import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // cacheComponents is intentionally off: this catalogue site uses the
  // classic static/dynamic model (static book pages, dynamic search),
  // which keeps `searchParams` pagination simple and predictable.
};

export default nextConfig;
