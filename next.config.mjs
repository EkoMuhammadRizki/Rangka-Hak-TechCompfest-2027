/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/beranda",
        destination: "/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
