/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: false,
    formats: ['image/webp', 'image/avif'],
  },
  compress: true,
  poweredByHeader: false,
  async redirects() {
    // El dominio antiguo de Vercel aún aparece en Google: se redirige al dominio principal.
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'genius-visa-and-travel.vercel.app' }],
        destination: 'https://geniusvctravel.com/:path*',
        permanent: true,
      },
    ]
  },
  experimental: {
    optimizeCss: true,
  },
}

export default nextConfig
