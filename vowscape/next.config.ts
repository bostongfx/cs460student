import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  images: { unoptimized: true },
  productionBrowserSourceMaps: false,
  devIndicators: false,
  allowedDevOrigins: ["192.168.1.151"],
};
export default nextConfig;
