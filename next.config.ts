import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Allow build even when Google Fonts CDN is unreachable (CI / restricted environments)
  },
};

export default nextConfig;
