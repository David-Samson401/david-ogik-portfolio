import type { NextConfig } from "next";
import fs from "fs";

const nextConfig: NextConfig = {
  // Case studies that moved to the short list on /work
  redirects: async () => [
    { source: "/work/javascript-amazon", destination: "/work", permanent: false },
    { source: "/work/amazon-html-css", destination: "/work", permanent: false },
  ],
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  webpack: (config) => {
    config.context = fs.realpathSync(config.context);
    return config;
  },
};

export default nextConfig;
