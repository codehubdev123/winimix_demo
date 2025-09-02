import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    domains: [
      "plus.unsplash.com",
      "images.unsplash.com",
      "shopo.quomodothemes.website",
    ],
  },
};

export default nextConfig;
