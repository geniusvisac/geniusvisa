import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/constants'
import { UPDATED } from '@/lib/guides'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // --- Español (principal) ---
    {
      url: SITE_URL,
      lastModified: new Date('2026-12-05'),
      changeFrequency: 'monthly',
      priority: 1,
      alternates: {
        languages: {
          'es-HN': SITE_URL,
          en: `${SITE_URL}/en`,
        },
      },
    },
    {
      url: `${SITE_URL}/visas/b1-b2`,
      lastModified: new Date('2026-12-05'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/visas/f1`,
      lastModified: new Date('2026-12-05'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/visas/h1b`,
      lastModified: new Date('2026-12-05'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/visas/familiares`,
      lastModified: new Date('2026-12-05'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/guias`,
      lastModified: new Date('2026-12-05'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/guias/como-sacar-visa-americana-honduras`,
      lastModified: new Date(UPDATED),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/guias/documentos-visa-turista-b1-b2`,
      lastModified: new Date(UPDATED),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/guias/preguntas-entrevista-visa-americana`,
      lastModified: new Date(UPDATED),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/guias/costo-tiempo-visa-americana-honduras`,
      lastModified: new Date(UPDATED),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/guias/visa-f1-estudiante-paso-a-paso`,
      lastModified: new Date(UPDATED),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/guias/visa-h1b-quien-puede-aplicar`,
      lastModified: new Date(UPDATED),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/guias/visa-familiares-como-pedirla`,
      lastModified: new Date(UPDATED),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/guias/como-elegir-asesor-de-visas`,
      lastModified: new Date(UPDATED),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/guias/como-llenar-ds-160-sin-errores`,
      lastModified: new Date(UPDATED),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/guias/evaluacion-gratis-visa-americana-con-ia`,
      lastModified: new Date(UPDATED),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/guias/riesgo-de-rechazo-visa-perfil`,
      lastModified: new Date(UPDATED),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/guias/me-negaron-la-visa-americana`,
      lastModified: new Date(UPDATED),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/viajes`,
      lastModified: new Date('2026-11-28'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/evaluacion`,
      lastModified: new Date('2026-10-12'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/cotizador`,
      lastModified: new Date('2026-10-12'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/privacidad`,
      lastModified: new Date('2026-10-10'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terminos`,
      lastModified: new Date('2026-10-10'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },

    // --- English ---
    {
      url: `${SITE_URL}/en`,
      lastModified: new Date('2026-11-28'),
      changeFrequency: 'monthly',
      priority: 1,
      alternates: {
        languages: {
          'es-HN': SITE_URL,
          en: `${SITE_URL}/en`,
        },
      },
    },
    {
      url: `${SITE_URL}/en/visas/b1-b2`,
      lastModified: new Date('2026-11-28'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/en/visas/f1`,
      lastModified: new Date('2026-11-28'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/en/visas/h1b`,
      lastModified: new Date('2026-11-28'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/en/visas/familiares`,
      lastModified: new Date('2026-11-28'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/en/privacy`,
      lastModified: new Date('2026-11-28'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/en/terms`,
      lastModified: new Date('2026-11-28'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/en/evaluation`,
      lastModified: new Date('2026-11-28'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ]
}
