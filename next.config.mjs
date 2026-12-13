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
  async headers() {
    // Las páginas públicas de contenido no cambian entre visitas: la red de Vercel las guarda
    // 10 minutos (y sirve la copia vieja mientras renueva) para que carguen rápido.
    // Cada despliegue nuevo limpia esa copia. Panel, evaluación y APIs quedan fuera.
    const cache = [
      { key: 'Cache-Control', value: 'public, max-age=0, s-maxage=600, stale-while-revalidate=86400' },
    ]
    return [
      { source: '/guias', headers: cache },
      { source: '/guias/:slug', headers: cache },
      { source: '/visas/:slug', headers: cache },
      { source: '/viajes', headers: cache },
      { source: '/en/visas/:slug', headers: cache },
      // Música de Navidad: archivo que no cambia, el navegador la guarda una semana
      { source: '/audio/:file', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }] },
    ]
  },
  experimental: {
    optimizeCss: true,
  },
}

export default nextConfig
