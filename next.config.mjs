import { existsSync } from 'node:fs'
import { join } from 'node:path'

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    // Música de Día de Reyes: el botón aparece solo cuando existe public/audio/reyes.mp3
    NEXT_PUBLIC_REYES_MUSIC: existsSync(join(process.cwd(), 'public/audio/reyes.mp3')) ? '1' : '',
  },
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
      // Los enlaces ya enviados de la guía 2026 abren la versión actual.
      { source: '/guia-genius-visa-2026.pdf', destination: '/guia-genius-visa-2027.pdf', permanent: true },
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
    // Cabeceras de seguridad para todas las páginas y APIs:
    // - X-Frame-Options / frame-ancestors: nadie puede meter el sitio (ni el panel) dentro de otra página.
    // - nosniff: el navegador no adivina el tipo de archivo.
    // - Referrer-Policy: al salir a otro sitio solo se comparte el dominio, no la ruta completa.
    // - Permissions-Policy: el sitio no usa cámara, micrófono ni ubicación; se bloquean.
    const security = [
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
    ]
    return [
      { source: '/:path*', headers: security },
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
    // Los estilos van dentro del HTML: el navegador no espera un archivo CSS aparte.
    inlineCss: true,
  },
}

export default nextConfig
