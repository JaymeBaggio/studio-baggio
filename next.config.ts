import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["10.154.87.200", "127.0.0.1"],
  devIndicators: false,
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Only studiobaggio.ai may frame its own pages; nothing external embeds the site.
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" }
        ]
      }
    ];
  },
  async redirects() {
    return [
      { source: "/fire-source", destination: "/work", permanent: true },
      { source: "/work/last30days", destination: "/last30days", permanent: true }
    ];
  }
};

export default nextConfig;
