import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next 16 defaults to ['image/webp'] only. AVIF is typically 20-30%
    // smaller again on photographs, which is most of this site's payload.
    // Order matters: the first format the browser accepts is the one served.
    formats: ["image/avif", "image/webp"],
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Vercel already sends HSTS. These are the rest of the baseline.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Keeps the full URL on same-origin, sends only the origin
          // cross-origin — so outbound analytics still attribute correctly
          // without leaking page paths.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
