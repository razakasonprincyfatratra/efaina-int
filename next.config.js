/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "efaina.com",
        pathname: "/img/**",
      },
    ],
  },
};

module.exports = nextConfig;
