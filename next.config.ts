import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow loading dev assets when accessing via LAN IP (e.g. 192.168.x.x:3000)
  allowedDevOrigins: ["192.168.100.35", "192.168.*"],
};

export default nextConfig;
