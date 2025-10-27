import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',  // ← This enables static export
  trailingSlash: true,
  images: {
    unoptimized: true
  }
}

export default nextConfig;
