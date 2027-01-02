import { Metadata } from 'next'
import { SITE_URL } from '@/lib/constants'
import { JsonLd } from '@/components/json-ld'
import { faqPageSchema, breadcrumbSchema } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'F1 Student Visa | Genius Visa Consultants',
  description: 'Get your F1 student visa to study in the United States. Free AI evaluation. Student visa experts. Tegucigalpa, Honduras.',
  keywords: 'F1 visa, US student visa, study in USA, academic visa america',
  alternates: {
    canonical: `${SITE_URL}/en/visas/f1`,
    languages: {
      'en': `${SITE_URL}/en/visas/f1`,
      'es-HN': `${SITE_URL}/visas/f1`,
      'x-default': `${SITE_URL}/visas/f1`,
    },
  },
  openGraph: {
    title: 'F1 Student Visa | Genius Visa Consultants',
    description: 'Get your F1 student visa to study in the United States. Free AI evaluation. Student visa experts. Tegucigalpa, Honduras.',
    url: `${SITE_URL}/en/visas/f1`,
    siteName: 'Genius Visa Consultants',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/images/viajero-genius-v2.png`,
        width: 1200,
        height: 630,
        alt: 'Genius Visa Consultants - Your Global Mobility',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'F1 Student Visa | Genius Visa Consultants',
    description: 'Get your F1 student visa to study in the United States. Free AI evaluation. Student visa experts. Tegucigalpa, Honduras.',
    images: [`${SITE_URL}/images/viajero-genius-v2.png`],
  },
}

const EVAL_URL = '/en/evaluation'
const WA_URL = 'https://wa.me/50497410936'
const ACCENT = '#C9A84C'

const faqs = [
  { q: `How far in advance should I apply?`, a: `It is recommended to apply at least 3-6 months before your class start date.` },
  { q: `Can I work with an F1 visa?`, a: `Yes, with restrictions. You can work up to 20 hours per week on campus during the semester.` },
  { q: `What is the OPT program?`, a: `Optional Practical Training allows you to work up to 12 months in your field of study after graduating.` },
  { q: `Can I bring my family?`, a: `Yes. Your spouse and minor children can travel with an F2 visa.` },
]

const crossLinks = [
  { label: 'Visa approved? Plan your US trip with Genius VC Travel', href: '/viajes', color: '#3DB89E' },
  { label: 'Your family coming too? See Family Visas F2', href: '/en/visas/familiares', color: '#C9A84C' },
]

export default function VisaF1EN() {
  return (
    <main className="bg-[#1A3A3A] min-h-screen">
      <JsonLd data={[
        faqPageSchema(`${SITE_URL}/en/visas/f1`, faqs, 'en'),
        breadcrumbSchema([{ name: 'Home', path: '/en' }, { name: 'F1 Visa', path: '/en/visas/f1' }]),
      ]} />
      <header className="fixed inset-x-0 top-0 z-50 bg-[#1A3A3A]/95 backdrop-blur-md shadow-lg">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <a href="/en" className="flex items-center gap-3">
            <img src="/images/logo-visa.webp" alt="Genius Visa Consultants" className="size-10 rounded-full object-cover" />
            <span className="hidden text-sm font-semibold tracking-widest uppercase text-white sm:block">Genius Visa Consultants</span>
          </a>
          <div className="flex items-center gap-4">
            <a href="/visas/f1" className="text-xs text-white/40 hover:text-white/70 transition-colors">🇭🇳 Español</a>
            <a href="/en" className="text-sm text-white/70 hover:text-white transition-colors">← Home</a>
          </div>
        </nav>
      </header>

      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center size-20 rounded-2xl mb-6 mx-auto" style={{ backgroundColor: ACCENT + '20', border: '1px solid ' + ACCENT + '40' }}>
            <span className="text-4xl">🎓</span>
          </div>
          <span className="inline-block text-sm font-semibold tracking-widest uppercase mb-4" style={{ color: ACCENT }}>Student Visa</span>
          <h1 className="font-heading text-5xl md:text-6xl text-white font-bold leading-tight mb-6">F1 Visa{' '}<br/>Student</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed mb-10">The visa to study at accredited universities, colleges, seminaries and academic programs in the United States.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={EVAL_URL} className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-sm text-[#1A3A3A] hover:opacity-90 transition-opacity" style={{ backgroundColor: ACCENT }}>Evaluate my profile for free →</a>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 border border-white/30 text-white px-8 py-4 rounded-full font-medium text-sm hover:border-white/70 transition-colors">Talk to an advisor</a>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-3xl text-[#1A3A3A] font-bold mb-8">Main requirements</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[`Admission letter (I-20) from SEVP-accredited institution`, `Valid passport with at least 6 months of validity`, `DS-160 form completed`, `Payment of SEVIS fee and MRV consular fee`, `Evidence of financial solvency to cover studies and living expenses`, `Proof of ties to home country`, `Academic records and previous diplomas`, `Motivation letter or statement of purpose`].map((req) => (
              <div key={req} className="flex items-start gap-3 p-4 bg-[#F8F6F1] rounded-xl">
                <span className="font-bold mt-0.5" style={{ color: ACCENT }}>✓</span>
                <p className="text-[#1A3A3A]/75 text-sm leading-relaxed">{req}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F8F6F1] py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-3xl text-[#1A3A3A] font-bold mb-8">The Genius process</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
            { num: '01', title: 'Profile evaluation', desc: 'We review your admission, academic history and financial situation to maximize your chances.' },
            { num: '02', title: 'Complete documentation', desc: 'We prepare every required document and complete the DS-160 with precision.' },
            { num: '03', title: 'Interview preparation', desc: 'We train you to confidently answer questions about your study plan and return to your country.' },
          ].map((step) => (
              <div key={step.num} className="bg-white rounded-2xl p-6 shadow-sm border-t-4" style={{ borderColor: ACCENT }}>
                <span className="font-heading text-4xl font-black" style={{ color: ACCENT }}>{step.num}</span>
                <h3 className="font-heading text-lg font-bold text-[#1A3A3A] mt-2 mb-3">{step.title}</h3>
                <p className="text-[#1A3A3A]/60 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#1A3A3A] py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-3xl text-white font-bold mb-10">Frequently asked questions — F1 Visa</h2>
          <div className="space-y-5">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl bg-white/5 border border-white/10 p-7 hover:bg-white/10 transition-colors">
                <h3 className="font-heading text-lg font-bold mb-3" style={{ color: ACCENT }}>{faq.q}</h3>
                <p className="text-white/70 leading-relaxed text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6" style={{ backgroundColor: ACCENT }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-heading text-3xl text-[#1A3A3A] font-bold mb-4">Ready to study in the United States?</h2>
          <p className="text-[#1A3A3A]/70 mb-8">Evaluate your profile for free and take the first step toward your US education.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={EVAL_URL} className="inline-flex items-center justify-center bg-[#1A3A3A] text-white px-8 py-4 rounded-full font-bold text-sm hover:opacity-90">Evaluate my profile for free →</a>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center border-2 border-[#1A3A3A] text-[#1A3A3A] px-8 py-4 rounded-full font-medium text-sm hover:bg-[#1A3A3A] hover:text-white transition-colors">WhatsApp: +504 9741-0936</a>
          </div>
        </div>
      </section>

      <section className="bg-[#0D2222] py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-white/50 text-sm text-center mb-6 uppercase tracking-widest">You might also be interested in</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {crossLinks.map((link) => (
              <a key={link.href} href={link.href} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-6 py-4 text-sm font-medium text-white hover:bg-white/10 transition-colors">
                <span className="size-2 rounded-full shrink-0" style={{ backgroundColor: link.color }} />
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-[#0D2222] py-6 px-6 text-center border-t border-white/5">
        <a href="/en" className="text-sm hover:opacity-80 transition-opacity" style={{ color: ACCENT }}>← Back to home</a>
        <p className="text-white/30 text-xs mt-2">© 2027 Genius Visa Consultants · Tegucigalpa, Honduras</p>
      </div>
    </main>
  )
}
