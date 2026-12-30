import type { NextConfig } from "next";
import { REDIRECTS, WWW_HOST } from "./src/lib/redirects";

const nextConfig: NextConfig = {
  // src/proxy.ts removes the slash and fixes the address in the same 301.
  skipTrailingSlashRedirect: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    // www is left to src/proxy.ts so an old www address still takes one step.
    return Object.entries(REDIRECTS).map(([source, destination]) => ({
      source,
      destination,
      statusCode: 301 as const,
      missing: [{ type: "host" as const, value: WWW_HOST }],
    }));
  },
};

export default nextConfig;
