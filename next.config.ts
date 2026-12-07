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
      { source: "/work/last30days", destination: "/last30days", permanent: true },
      // The December 2026 preview addresses, now at their real ones.
      { source: "/home-next", destination: "/", permanent: false },
      { source: "/home-next/enquire", destination: "/enquire", permanent: false },
      { source: "/services-next", destination: "/services", permanent: false }
    ];
  }
};

export default nextConfig;
