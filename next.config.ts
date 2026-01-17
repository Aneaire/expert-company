import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable experimental features for better performance
  experimental: {
    // Enable optimizePackageImports for better tree shaking
    optimizePackageImports: ['@libsql/client', 'drizzle-orm'],
  },

  // Configure ISR for blog pages
  generateBuildId: async () => {
    // Use a stable build ID to enable ISR
    return 'build-' + Date.now();
  },

  // Image optimization settings
  images: {
    domains: ['www.expertsolutionoutsourcingbpo.com', 'expertsolutionoutsourcingbpo.com', 'localhost'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },

  // Headers for better SEO and performance
  async headers() {
    return [
      {
        source: '/blogs/:slug*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
          },
        ],
      },
    ];
  },
};

export default nextConfig;