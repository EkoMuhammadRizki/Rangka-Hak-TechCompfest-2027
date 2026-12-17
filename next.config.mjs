/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // pdfkit membaca file font standar (Times-Roman dkk) dari direktori
    // paketnya sendiri. Kalau ikut di-bundle ke fungsi serverless, file itu
    // hilang dan render PDF gagal di Vercel meski lolos di lokal.
    serverComponentsExternalPackages: ["@react-pdf/renderer", "pdfkit"],
  },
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
