// Datos estructurados (schema.org) reutilizables.
// La Organization, LocalBusiness y WebSite viven en app/layout.tsx (@id: /#organization).
// Las guías (/guias/*) ya generan su propio Article + FAQPage + BreadcrumbList en components/guide-page.tsx.
import { SITE_URL } from '@/lib/constants'

export const ORG_ID = `${SITE_URL}/#organization`

export type FaqInput = { q: string; a: string }

/** FAQPage. Usar solo con preguntas que se muestran en la página. */
export function faqPageSchema(url: string, faqs: FaqInput[], lang: 'es' | 'en' = 'es') {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    inLanguage: lang,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

/** BreadcrumbList. path "" = inicio. */
export function breadcrumbSchema(crumbs: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path}`,
    })),
  }
}

/** Genius VC Travel (/viajes), enlazada a la organización principal. */
export function travelAgencySchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    '@id': `${SITE_URL}/viajes#travelagency`,
    name: 'Genius VC Travel',
    url: `${SITE_URL}/viajes`,
    description:
      'Agencia de viajes premium en Tegucigalpa. Escapadas de lujo, lunas de miel y experiencias VIP diseñadas a tu medida.',
    image: `${SITE_URL}/images/viajero-genius-v2.png`,
    telephone: '+50497410936',
    email: 'geniusvisac@gmail.com',
    address: { '@type': 'PostalAddress', addressLocality: 'Tegucigalpa', addressCountry: 'HN' },
    inLanguage: 'es',
    parentOrganization: { '@id': ORG_ID },
    sameAs: [
      'https://instagram.com/geniusvisac',
      'https://www.facebook.com/share/1BfV3v4agj/?mibextid=wwXIfr',
    ],
  }
}
