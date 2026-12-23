import { ArrowRight } from 'lucide-react'
import { Reveal } from './reveal'
import { guideList } from '@/lib/guides'

const FEATURED = [
  'costo-tiempo-visa-americana-honduras',
  'como-sacar-visa-americana-honduras',
  'documentos-visa-turista-b1-b2',
  'preguntas-entrevista-visa-americana',
  'me-negaron-la-visa-americana',
  'como-llenar-ds-160-sin-errores',
]

export function GuidesTeaser() {
  const items = FEATURED.map((s) => guideList.find((g) => g.slug === s)).filter(
    (g): g is NonNullable<typeof g> => Boolean(g),
  )
  return (
    <section id="guias" className="bg-background py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <span className="text-sm font-medium tracking-wide text-[#278069]">Blog y guías</span>
          <h2 className="mt-3 text-balance font-heading text-4xl text-primary md:text-5xl">
            Lo que más se pregunta sobre la visa americana
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Respuestas claras para hondureños: costos, documentos, entrevista y qué hacer si te niegan la visa.
          </p>
        </Reveal>

        <ul className="mt-12 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((g, i) => (
            <Reveal key={g.slug} delay={i * 60} as="li">
              <a
                href={`/guias/${g.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-lg"
              >
                <h3 className="font-heading text-lg text-primary">{g.cardTitle}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{g.summary}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-gold-ink transition-colors group-hover:text-teal-deep">
                  Leer guía
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          ))}
        </ul>

        <div className="mt-10">
          <a href="/guias" className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-deep hover:text-gold-ink">
            Ver todas las guías
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
