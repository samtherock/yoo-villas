import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  images: {
    ...(isDev ? { unoptimized: true } : {}),
  },
};

export default nextConfig;
