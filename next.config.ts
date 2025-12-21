import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https', // Config to allow images from randomuser.me
        hostname: 'randomuser.me',
      },
    ],
  },
};

export default nextConfig;
