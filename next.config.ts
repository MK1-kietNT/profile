import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
    // Allow data: URLs for uploaded base64 images
    dangerouslyAllowSVG: true,
  },
};

export default nextConfig;
