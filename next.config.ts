import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Habilita React strict mode para detectar problemas en desarrollo
  reactStrictMode: true,
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
