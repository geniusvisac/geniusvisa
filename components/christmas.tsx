'use client'
import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { CHRISTMAS_THEME } from '@/lib/season'

/** Línea de saludo discreta, dentro del hero (no es fija, no tapa el menú). */
export function ChristmasGreeting({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  if (!CHRISTMAS_THEME) return null
  const es = lang === 'es'
  return (
    <div className="mb-6 flex items-center gap-3 text-xs tracking-wide text-gold/90 md:text-sm">
      <span aria-hidden="true" className="h-px w-6 bg-gold/40 md:w-10" />
      <span>
        {es ? 'Feliz Navidad de parte de todo el equipo Genius' : 'Merry Christmas from the whole Genius team'}
      </span>
      <a
        href={es ? '/evaluacion' : '/en/evaluation'}
        className="group hidden items-center gap-1 font-semibold text-gold underline-offset-4 hover:underline sm:inline-flex"
      >
        {es ? 'Evalúa tu perfil gratis' : 'Free profile assessment'}
        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
      </a>
      <span aria-hidden="true" className="h-px flex-1 bg-gold/25" />
    </div>
  )
}

/** Brillos dorados muy suaves y desenfocados (estáticos, sin peso). */
export function ChristmasGlow() {
  if (!CHRISTMAS_THEME) return null
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-[8%] top-[18%] size-40 rounded-full bg-gold/15 blur-3xl" />
      <div className="absolute right-[14%] top-[10%] size-56 rounded-full bg-gold/10 blur-3xl" />
      <div className="absolute bottom-[12%] left-[42%] size-44 rounded-full bg-gold/10 blur-3xl" />
      <div className="absolute right-[30%] top-[38%] size-6 rounded-full bg-gold/30 blur-md" />
      <div className="absolute left-[24%] top-[62%] size-5 rounded-full bg-gold/25 blur-md" />
      <div className="absolute left-[58%] top-[16%] size-4 rounded-full bg-gold/30 blur-sm" />
      <div className="absolute right-[6%] bottom-[30%] size-5 rounded-full bg-gold/25 blur-md" />
    </div>
  )
}

/** Nieve ligera: solo pantallas grandes, se apaga con "reducir movimiento" y cuando no se ve. */
export function ChristmasSnow() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!CHRISTMAS_THEME) return
    const canvas = ref.current
    if (!canvas) return
    const desktop = window.matchMedia('(min-width: 1024px)')
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!desktop.matches || calm.matches) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = 0
    let h = 0
    const resize = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w
      canvas.height = h
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const COUNT = 40
    const flakes = Array.from({ length: COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.8 + Math.random() * 1.8,
      v: 0.25 + Math.random() * 0.55,
      d: Math.random() * Math.PI * 2,
      a: 0.25 + Math.random() * 0.35,
    }))

    let raf = 0
    let visible = true
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const f of flakes) {
        f.y += f.v
        f.d += 0.008
        f.x += Math.sin(f.d) * 0.25
        if (f.y > h + 4) {
          f.y = -4
          f.x = Math.random() * w
        }
        ctx.beginPath()
        ctx.fillStyle = `rgba(248,246,241,${f.a})`
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    const start = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(draw)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      visible ? start() : stop()
    })
    io.observe(canvas)
    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVis)
    start()

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  if (!CHRISTMAS_THEME) return null
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden size-full lg:block"
    />
  )
}

/** Gorro de Santa para el botón de WhatsApp (rojo apagado y blanco hueso, nada chillón). */
export function SantaHat() {
  if (!CHRISTMAS_THEME) return null
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 34"
      className="pointer-events-none absolute -left-2.5 -top-4 z-10 w-9 -rotate-[18deg] drop-shadow-md"
    >
      <path d="M6 24 C 8 8, 20 2, 30 6 C 26 10, 28 18, 34 24 Z" fill="#A82B2B" />
      <path d="M6 24 C 8 8, 20 2, 30 6 C 24 12, 20 18, 17 24 Z" fill="#C13A3A" opacity=".55" />
      <rect x="3" y="22" width="34" height="8" rx="4" fill="#F8F6F1" />
      <circle cx="31" cy="6" r="4.2" fill="#F8F6F1" />
    </svg>
  )
}
