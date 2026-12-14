'use client'
import { useState, useEffect, useRef } from 'react'
import { Check, LoaderCircle } from 'lucide-react'
import { Reveal } from './reveal'
import { FACTORS, FACTOR_ORDER, type FactorKey } from '@/lib/visa-model'

/**
 * Demostración del flujo REAL de /evaluacion: cuestionario de 3 pasos → análisis con IA →
 * puntaje de 0 a 100 desglosado en 6 factores, con fortalezas, riesgos y recomendaciones.
 * Los datos son un ejemplo ilustrativo (ficticio). No muestra probabilidades de aprobación.
 */
const STEPS = [
  { label: 'Información personal', answer: '28 años · Honduras · Primera solicitud', at: 700 },
  { label: 'Perfil', answer: 'Turismo · Ingeniero · 3 a 5 años en el empleo', at: 1600 },
  { label: 'Arraigos', answer: 'Casado · Con propiedad · Fondos propios', at: 2500 },
]
const LOAD_STEPS = [
  'Revisando historial migratorio',
  'Evaluando arraigos y situación económica',
  'Analizando su perfil con inteligencia artificial',
  'Generando recomendaciones personalizadas',
]
const LOAD_START = 3300
const LOAD_EVERY = 700
const RESULT_AT = LOAD_START + LOAD_STEPS.length * LOAD_EVERY + 300
const END = RESULT_AT + 1800

// Ejemplo ilustrativo: puntos por factor (máximos reales del modelo)
const EXAMPLE: Record<FactorKey, number> = { purpose: 12, work: 21, family: 18, funding: 8, history: 13, travel: 4 }
const EXAMPLE_SCORE = FACTOR_ORDER.reduce((s, k) => s + EXAMPLE[k], 0)

const barColor = (ratio: number) => (ratio >= 0.7 ? '#3DB89E' : ratio >= 0.5 ? '#C9A84C' : '#E05252')

export function AiMockup() {
  const [t, setT] = useState(-1) // ms transcurridos de la demostración (-1 = sin iniciar)
  const timers = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => () => { if (timers.current) clearInterval(timers.current) }, [])

  function startDemo() {
    if (timers.current) clearInterval(timers.current)
    const t0 = performance.now()
    setT(0)
    timers.current = setInterval(() => {
      const el = performance.now() - t0
      setT(Math.min(el, END))
      if (el >= END && timers.current) clearInterval(timers.current)
    }, 100)
  }

  const started = t >= 0
  const running = started && t < END
  const showResult = t >= RESULT_AT
  const loading = t >= LOAD_START && !showResult
  const loadStage = Math.min(LOAD_STEPS.length - 1, Math.floor((t - LOAD_START) / LOAD_EVERY))

  const ratio = EXAMPLE_SCORE / 100
  const ring = 2 * Math.PI * 38

  return (
    <section className="bg-[#0D2222] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div>
              <p className="text-[#C9A84C] text-sm font-semibold tracking-widest uppercase mb-4">IA Consular</p>
              <h2 className="font-heading text-4xl text-white md:text-5xl font-bold leading-tight">
                Ve la IA en acción antes de evaluar tu perfil
              </h2>
              <p className="mt-5 text-white/60 leading-relaxed">
                Respondes unas preguntas en 3 pasos y nuestra inteligencia artificial analiza tu perfil con los factores que los oficiales consulares consideran, para darte un diagnóstico personalizado en minutos.
              </p>
              <ul className="mt-8 space-y-3">
                {[
                  'Criterios consulares actualizados a Diciembre 2026',
                  'Puntaje de 0 a 100, desglosado en 6 factores',
                  'Tus fortalezas, factores de riesgo y recomendaciones',
                  'Consejos para la entrevista y reporte en PDF',
                  'Gratis, confidencial y sin compromiso · 2 minutos',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-white/70 text-sm">
                    <span className="text-[#C9A84C] font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <a href="/evaluacion" className="mt-8 inline-flex items-center gap-2 bg-[#C9A84C] text-[#1A3A3A] px-8 py-4 rounded-full text-sm font-bold hover:opacity-90 transition-opacity">
                Evaluar mi perfil ahora →
              </a>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="bg-[#1A3A3A] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10">
              <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10 bg-[#0D2222]">
                <div className="flex gap-1.5">
                  <span className="size-3 rounded-full bg-red-500/70"></span>
                  <span className="size-3 rounded-full bg-yellow-500/70"></span>
                  <span className="size-3 rounded-full bg-green-500/70"></span>
                </div>
                <div className="flex items-center gap-2 mx-auto">
                  <span className="size-2 rounded-full bg-[#C9A84C]"></span>
                  <span className="text-xs text-white/50 font-medium">Genius · Evaluación de Perfil</span>
                </div>
                <span className="rounded-full border border-white/15 px-2 py-0.5 text-[10px] uppercase tracking-wider text-white/40">Ejemplo</span>
              </div>

              <div className="h-[26rem] overflow-y-auto p-5" aria-live="polite">
                {!started && (
                  <div className="flex h-full flex-col justify-center" aria-label="Vista previa del resultado">
                    <div className="flex items-center gap-5 opacity-60">
                      <div className="relative size-24 shrink-0">
                        <svg viewBox="0 0 90 90" className="size-24 -rotate-90" aria-hidden="true">
                          <circle cx="45" cy="45" r="38" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
                          <circle cx="45" cy="45" r="38" fill="none" stroke="#C9A84C" strokeOpacity="0.45" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${ring * 0.12} ${ring}`} />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="font-heading text-3xl font-bold leading-none text-white/35">—</span>
                          <span className="text-[10px] text-white/40">de 100</span>
                        </div>
                      </div>
                      <p className="text-xs leading-relaxed text-white/45">Aquí aparecerá tu puntaje de 0 a 100, desglosado en 6 factores.</p>
                    </div>
                    <ul className="mt-5 space-y-3 opacity-50" aria-hidden="true">
                      {FACTOR_ORDER.map((k) => (
                        <li key={k}>
                          <div className="mb-1 flex items-baseline justify-between gap-3">
                            <span className="text-xs font-semibold text-white/60">{FACTORS[k].es.label}</span>
                            <span className="shrink-0 text-xs tabular-nums text-white/30">— / {FACTORS[k].max}</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-white/10" />
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 text-center text-xs text-white/45">Pulsa &quot;Ver demostración&quot; para ver cómo funciona, paso a paso</p>
                  </div>
                )}

                {started && !loading && !showResult && (
                  <div>
                    <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#C9A84C]">Cuestionario</p>
                    <ul className="space-y-4">
                      {STEPS.map((s, i) => {
                        const done = t >= s.at
                        const active = !done && (i === 0 || t >= STEPS[i - 1].at)
                        return (
                          <li key={s.label} className={`transition-opacity duration-500 ${done || active ? 'opacity-100' : 'opacity-30'}`}>
                            <div className="flex items-center gap-3">
                              {done ? (
                                <span className="inline-flex size-6 items-center justify-center rounded-full bg-[#3DB89E]/15"><Check className="size-3.5 text-[#3DB89E]" /></span>
                              ) : active ? (
                                <LoaderCircle className="size-6 animate-spin text-[#C9A84C]" />
                              ) : (
                                <span className="inline-flex size-6 rounded-full border border-white/20" />
                              )}
                              <span className="text-sm font-semibold text-white/90">Paso {i + 1} de 3 · {s.label}</span>
                            </div>
                            {done && <p className="mt-1.5 ml-9 text-xs text-white/50">{s.answer}</p>}
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                )}

                {loading && (
                  <div>
                    <p className="mb-5 text-center font-heading text-lg font-bold text-white">Analizando su perfil</p>
                    <ul className="space-y-4">
                      {LOAD_STEPS.map((s, i) => (
                        <li key={s} className={`flex items-center gap-3 text-sm transition-opacity duration-500 ${i <= loadStage ? 'opacity-100' : 'opacity-30'}`}>
                          {i < loadStage ? (
                            <span className="inline-flex size-6 items-center justify-center rounded-full bg-[#3DB89E]/15"><Check className="size-3.5 text-[#3DB89E]" /></span>
                          ) : i === loadStage ? (
                            <LoaderCircle className="size-6 animate-spin text-[#C9A84C]" />
                          ) : (
                            <span className="inline-flex size-6 rounded-full border border-white/20" />
                          )}
                          <span className={i <= loadStage ? 'text-white/85' : 'text-white/50'}>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {showResult && (
                  <div className="animate-in fade-in duration-700">
                    <div className="flex items-center gap-5">
                      <div className="relative size-24 shrink-0">
                        <svg viewBox="0 0 90 90" className="size-24 -rotate-90" aria-hidden="true">
                          <circle cx="45" cy="45" r="38" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
                          <circle cx="45" cy="45" r="38" fill="none" stroke="#3DB89E" strokeWidth="8" strokeLinecap="round" strokeDasharray={ring} strokeDashoffset={ring * (1 - ratio)} />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="font-heading text-3xl font-bold leading-none text-[#3DB89E]">{EXAMPLE_SCORE}</span>
                          <span className="text-[10px] text-white/40">de 100</span>
                        </div>
                      </div>
                      <p className="text-xs leading-relaxed text-white/55">Tu puntaje de 0 a 100, desglosado en 6 factores. Es una guía orientativa, no una probabilidad de aprobación.</p>
                    </div>

                    <ul className="mt-5 space-y-3">
                      {FACTOR_ORDER.map((k) => {
                        const max = FACTORS[k].max
                        const r = EXAMPLE[k] / max
                        const c = barColor(r)
                        return (
                          <li key={k}>
                            <div className="mb-1 flex items-baseline justify-between gap-3">
                              <span className="text-xs font-semibold text-white/85">{FACTORS[k].es.label}</span>
                              <span className="shrink-0 text-xs font-bold tabular-nums" style={{ color: c }}>{EXAMPLE[k]}<span className="font-normal text-white/35"> / {max}</span></span>
                            </div>
                            <div className="h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full" style={{ width: `${Math.round(r * 100)}%`, backgroundColor: c }} /></div>
                          </li>
                        )
                      })}
                    </ul>

                    <div className="mt-5 space-y-2 text-xs leading-relaxed">
                      <p className="rounded-lg bg-white/5 px-3 py-2 text-white/70"><span className="font-semibold text-[#3DB89E]">Fortaleza · </span>Empleo estable con antigüedad: te vincula a tu país.</p>
                      <p className="rounded-lg bg-white/5 px-3 py-2 text-white/70"><span className="font-semibold text-[#E05252]">Factor de riesgo · </span>Historial de viajes limitado.</p>
                      <p className="rounded-lg bg-white/5 px-3 py-2 text-white/70"><span className="font-semibold text-[#C9A84C]">Recomendación · </span>Reúne carta laboral y comprobantes de ingresos recientes.</p>
                    </div>
                    <p className="mt-4 text-[11px] leading-relaxed text-white/35">Ejemplo ilustrativo con datos ficticios. Ninguna evaluación garantiza la aprobación: la decisión final es del oficial consular.</p>
                  </div>
                )}
              </div>

              <div className="px-5 py-4 border-t border-white/10 bg-[#0D2222]">
                <button onClick={startDemo} disabled={running} className="w-full py-2.5 rounded-full bg-[#C9A84C]/10 border border-[#C9A84C]/30 text-[#C9A84C] text-sm font-semibold hover:bg-[#C9A84C]/20 transition-colors disabled:opacity-50">
                  {running ? 'Analizando perfil...' : started ? '↺ Ver de nuevo' : '▶ Ver demostración'}
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
