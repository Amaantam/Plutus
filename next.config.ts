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
};

export default nextConfig;