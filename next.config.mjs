/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Allow self-hosted images at any path under /public
    remotePatterns: [],
  },
};

export default nextConfig;
