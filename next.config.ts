import type { NextConfig } from "next";
import { optimizedImageHosts } from "./lib/imageHosts";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains",
          },
          // Only our own pages may frame the site (blocks clickjacking)
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Content-Security-Policy",
            value:
              "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/programs", destination: "/", permanent: true },
      { source: "/careers", destination: "/contact", permanent: true },
      { source: "/register", destination: "/contact", permanent: true },
    ];
  },
  images: {
    // Only these hosts go through the optimizer; other remote images render
    // unoptimized via canOptimizeImage() in lib/imageHosts.ts.
    remotePatterns: optimizedImageHosts.map((hostname) => ({
      protocol: "https" as const,
      hostname,
    })),
    localPatterns: [
      // Local images without query strings (public/ files)
      { pathname: "/**", search: "" },
      // Staff photos carry a ?v=<hash> that changes with the photo
      // (backend/lib/staffImage.ts)
      { pathname: "/api/public/staff/**" },
    ],
  },
};

export default nextConfig;
