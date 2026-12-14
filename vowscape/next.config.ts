import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  productionBrowserSourceMaps: false,
  devIndicators: false,
  allowedDevOrigins: ["192.168.1.151"],
};
export default nextConfig;
