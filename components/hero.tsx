'use client'
import { ArrowRight } from 'lucide-react'
import { ChristmasGlow, ChristmasGreeting, ChristmasLights, ChristmasSnow } from './christmas'
import { SleighFlight } from './christmas-flight'
import {
  NewYearFireworks,
  NewYearFlight,
  NewYearGreeting,
  NewYearHanging,
  NewYearMobileDecor,
  NewYearPhotoDecor,
} from './newyear'
import {
  KingsDesert,
  KingsGreeting,
  KingsMobileDecor,
  KingsPhotoDecor,
  KingsSky,
  KingsStar,
} from './reyes'
import { CHRISTMAS_THEME, GOLD_BUTTON, KINGS_THEME, NEWYEAR_THEME } from '@/lib/season'

const EVAL_URL = '/evaluacion'

const stats = [
  { value: '15+', label: 'Años de experiencia' },
  { value: '25+', label: 'Países atendidos' },
  { value: '98%', label: 'Clientes satisfechos' },
  { value: '500+', label: 'Familias asesoradas' },
]

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[76vh] items-center overflow-hidden bg-teal-deep md:min-h-0"
    >
      {/* Dot grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #f8f6f1 1px, transparent 0)',
          backgroundSize: '22px 22px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 size-[28rem] rounded-full bg-teal/10 blur-3xl"
      />
      <ChristmasGlow />
      <ChristmasSnow />
      <NewYearFireworks />
      <ChristmasLights />
      <NewYearHanging />
      <KingsSky />
      <KingsStar />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-6 pt-28 md:px-8 md:pb-6 md:pt-32">

        {/* TOP: 2 columnas — texto izquierda, imagen derecha */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">

          {/* LEFT — text content */}
          <div className="relative z-[2] pt-2">
            <div className="hero-rise">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-1.5 text-xs tracking-wide text-gold">
                Genius Visa Consultants · Genius VC Travel
              </span>
            </div>
            <h1 className="mt-5 text-balance font-heading text-4xl leading-[1.05] text-offwhite md:text-5xl lg:text-6xl">
              Tu movilidad global, nuestra misión
            </h1>
            <div className="hero-rise" style={{ animationDelay: '200ms' }}>
              <p className="mt-4 max-w-xl text-pretty text-lg leading-relaxed text-offwhite/70">
                Más de 15 años conectando personas con el mundo. Visas, viajes y libertad.
              </p>
            </div>
            <div className="hero-rise" style={{ animationDelay: '300ms' }}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={EVAL_URL}
                  className={`group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-transform duration-300 hover:scale-[1.03] ${CHRISTMAS_THEME ? "bg-[#C9A84C] text-[#A91F29] shadow-[0_6px_20px_rgba(201,168,76,0.35)]" : NEWYEAR_THEME || KINGS_THEME ? GOLD_BUTTON : "bg-gold text-teal-deep"}`}
                >
                  Evaluar mi perfil gratis
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#visas"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-offwhite/30 px-7 py-3.5 text-sm font-medium text-offwhite transition-colors hover:border-offwhite/70"
                >
                  Conoce nuestros servicios
                </a>
              </div>
            </div>
            <ChristmasGreeting />
            <NewYearGreeting />
            <NewYearMobileDecor />
            <KingsGreeting />
            <KingsMobileDecor />
          </div>

          {/* RIGHT — image */}
          {/* La foto solo se ve en pantallas grandes: se adelanta ahí y el celular no la descarga */}
          <link
            rel="preload"
            as="image"
            href="/images/genius-vc-travel-lounge.webp"
            media="(min-width: 1024px)"
            fetchPriority="high"
          />
          <div className="hero-rise hidden lg:block" style={{ animationDelay: '150ms' }}>
            <div className="relative w-full mt-2">
              <img
                src="/images/genius-vc-travel-lounge.webp"
                alt="Consultor Genius VC Travel asesorando a una pareja en sala de reuniones de lujo"
                className="w-full rounded-2xl object-cover shadow-xl"
                loading="lazy"
                width={1200}
                height={710}
              />
              <NewYearPhotoDecor />
              <KingsPhotoDecor />
            </div>
          </div>

        </div>

        {/* BOTTOM: estadísticas en fila completa bajo las 2 columnas */}
        <div className="hero-rise relative z-[2]" style={{ animationDelay: '450ms' }}>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-6 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-heading text-2xl text-gold md:text-3xl">{stat.value}</dt>
                <dd className="mt-1 text-sm text-offwhite/60">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

      </div>

      {/* Trineo en Navidad; avión de Honduras en Año Nuevo y con el sitio normal. Capa decorativa, sin bloquear clics */}
      {CHRISTMAS_THEME ? <SleighFlight /> : null}
      <NewYearFlight />
      <KingsDesert />
    </section>
  )
}
