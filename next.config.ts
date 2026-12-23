import type { NextConfig } from "next";
import fs from "fs";

const nextConfig: NextConfig = {
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  // Projects that used to be on the site
  redirects: async () =>
    ["flight-search", "javascript-amazon", "amazon-html-css"].map((slug) => ({
      source: `/work/${slug}`,
      destination: "/work",
      permanent: false,
    })),
  webpack: (config) => {
    config.context = fs.realpathSync(config.context);
    return config;
  },
};

export default nextConfig;
