import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [88]
  },
  outputFileTracingRoot: process.cwd()
};

export default nextConfig;
