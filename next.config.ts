import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "(www\\.)?click4loans\\.axgenex\\.com",
          },
        ],
        destination: "https://www.click4loans.in/:path*",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
