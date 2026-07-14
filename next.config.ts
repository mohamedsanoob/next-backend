import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.gstatic.com', // Fixes both the subdomain matching and removes the syntax symbols
        pathname: '/**', 
      },
    ],
  },
  /* config options here */
};

export default nextConfig;
