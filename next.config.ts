import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
  },
  async headers() {
    return [
      {
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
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
      // 301 Permanent Redirects for location slug variations / legacy crawls
      {
        source: "/location/pune-camp",
        destination: "/location/camp-pune",
        permanent: true,
      },
      {
        source: "/location/fc-road",
        destination: "/location/shivajinagar",
        permanent: true,
      },
      {
        source: "/location/senapati-bapat-road",
        destination: "/location/shivajinagar",
        permanent: true,
      },
      {
        source: "/location/deccan",
        destination: "/location/shivajinagar",
        permanent: true,
      },
      {
        source: "/location/nigdi",
        destination: "/location/pimpri-chinchwad",
        permanent: true,
      },
      {
        source: "/location/akurdi",
        destination: "/location/pimpri-chinchwad",
        permanent: true,
      },
      {
        source: "/location/pcmc",
        destination: "/location/pimpri-chinchwad",
        permanent: true,
      },
      {
        source: "/location/kondhwa",
        destination: "/location/swargate",
        permanent: true,
      },
      {
        source: "/location/pune-station",
        destination: "/location/pune-railway-station",
        permanent: true,
      },
      {
        source: "/location/swargate-bus-stand",
        destination: "/location/swargate",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;


