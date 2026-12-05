import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/constants'
import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { TrustBar } from '@/components/trust-bar'
import { VisaServices } from '@/components/visa-services'
import { Steps } from '@/components/steps'
import { AiMockup } from '@/components/ai-mockup'
import { AiEvaluation } from '@/components/ai-evaluation'
import { Pricing } from '@/components/pricing'
import { Guarantees } from '@/components/guarantees'
import { GuidesTeaser } from '@/components/guides-teaser'
import { TravelSection } from '@/components/travel-section'
import { Mascot } from '@/components/mascot'
import { Testimonials } from '@/components/testimonials'
import { About } from '@/components/about'
import { Contact } from '@/components/contact'
import { SiteFooter } from '@/components/site-footer'
import { WhatsappButton } from '@/components/whatsapp-button'
import { ExitPopup } from '@/components/exit-popup'

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_URL,
    languages: {
      'es-HN': SITE_URL,
      'en': `${SITE_URL}/en`,
      'x-default': SITE_URL,
    },
  },
  openGraph: {
    title: 'Genius Visa Consultants · Tu Movilidad Global',
    description: 'Más de 15 años ayudando a obtener visas americanas. Evaluación gratuita con IA disponible ahora. Servicio en 25+ países desde Honduras.',
    url: SITE_URL,
    siteName: 'Genius Visa Consultants',
    locale: 'es_HN',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/images/viajero-genius-v2.png`,
        width: 1200,
        height: 630,
        alt: 'Genius Visa Consultants - Tu Movilidad Global',
      },
    ],
  },
}

export default function Page() {
  return (
    <main className="bg-background">
      <Navbar />
      <Hero />
      <TrustBar />
      <VisaServices />
      <Steps />
      <AiMockup />
      <AiEvaluation />
      <Pricing />
      <Guarantees />
      <GuidesTeaser />
      <TravelSection />
      <Mascot />
      <Testimonials />
      <About />
      <Contact />
      <SiteFooter />
      <WhatsappButton />
      <ExitPopup />
    </main>
  )
}
