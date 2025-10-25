import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['raw.githubusercontent.com', 'tokens.pancakeswap.finance'],
  },
};

export default nextConfig;
