import type { NextConfig } from "next";

const R2_PUBLIC_URL = process.env.R2_PUBLIC_URL;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    serverActions: {
      bodySizeLimit: "30mb",
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  // Public images default to max-age=0, so every page view re-requests the logo
  // (navbar + intro + favicon). One day of browser cache cuts those CDN requests.
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
  async rewrites() {
    if (!R2_PUBLIC_URL) return [];
    return [
      {
        source: "/img/:path*",
        destination: `${R2_PUBLIC_URL}/:path*`,
      },
    ];
  },
};

export default nextConfig;
