import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // One address for the whole site, so search engines don't see copies of it
  redirects: async () =>
    ["www\\.tejasjadhav\\.design", "surprisingly-tejas\\.vercel\\.app"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: "https://tejasjadhav.design/:path*",
      permanent: true,
    })),
};

export default nextConfig;
