import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },

  cacheComponents: true,
  partialPrefetching: true,

  sassOptions: {
    includePaths: [path.join(process.cwd(), "sass")],

    additionalData: `
      @use "config/variables" as *;
      @use "config/mixin" as *;
    `,
  },
   images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "lightsteelblue-worm-895319.hostingersite.com",
                pathname: "/wp-content/uploads/**",
            },
        ],
    },
};

export default nextConfig;