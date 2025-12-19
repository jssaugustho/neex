import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactStrictMode: false,

  transpilePackages: ["@neex/core"],
};

export default nextConfig;
