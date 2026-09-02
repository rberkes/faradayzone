import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
      },
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/products/dyneema-faraday-travel-pouch",
        destination: "/products/dyneema-faraday-wallet",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
