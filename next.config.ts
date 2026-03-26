import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  devIndicators: {
    // @ts-ignore
    appIsrStatus: false,
    // @ts-ignore
    buildActivity: false,
  },
  experimental: {
    // @ts-ignore
    vercelToolbar: false,
  },
};

export default nextConfig;
