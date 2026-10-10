import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "calgirlanjali.in",
          },
        ],
        destination: "https://www.calgirlanjali.in/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "calgirlanjali.vercel.app",
          },
        ],
        destination: "https://www.calgirlanjali.in/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;


