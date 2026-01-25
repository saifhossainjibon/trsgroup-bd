// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
//   output: 'export',
//   images: {
//     unoptimized: true,
//   },
// };

// export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true, // Keep this for static export, or remove for optimization
    domains: ['trsgroup-backend-server.vercel.app'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'trsgroup-backend-server.vercel.app',
        pathname: '/**',
      },
    ],
  }
}

module.exports = nextConfig;