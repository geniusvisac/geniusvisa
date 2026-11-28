import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/constants'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: `${SITE_URL}/en`,
    languages: {
      'en': `${SITE_URL}/en`,
      'es-HN': SITE_URL,
      'x-default': SITE_URL,
    },
  },
  // Fallback en inglés para cualquier página de /en que no defina su propio twitter
  // (si no, hereda el twitter en español del layout raíz).
  twitter: {
    card: 'summary_large_image',
    title: 'Genius Visa Consultants | US Visa Experts · Honduras',
    description: 'Over 15 years helping people obtain US visas. Free AI evaluation.',
    images: [`${SITE_URL}/images/viajero-genius-v2.png`],
  },
}

export default function EnLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
