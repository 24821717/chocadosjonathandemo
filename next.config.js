/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    // Listo para una futura migración a next/image
    formats: ["image/avif", "image/webp"],
  },
}

module.exports = nextConfig
