'use client'
import { useEffect, useRef } from 'react'
import { ArrowRight, Snowflake } from 'lucide-react'
import { CHRISTMAS_THEME } from '@/lib/season'

/** Letrero de saludo: cápsula con marco dorado, copo y mensaje (dentro del hero, no fija). */
export function ChristmasGreeting({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  if (!CHRISTMAS_THEME) return null
  const es = lang === 'es'
  return (
    <div className="mb-8 mt-10 md:mt-14">
      <div className="relative inline-flex max-w-full flex-wrap items-center gap-x-4 gap-y-1 rounded-2xl border border-gold/50 bg-gradient-to-r from-gold/20 via-gold/10 to-transparent px-5 py-3 shadow-[0_0_32px_rgba(201,168,76,0.18)]">
        <Snowflake aria-hidden="true" className="xmas-spin size-7 shrink-0 text-gold" strokeWidth={1.5} />
        <div className="leading-tight">
          <p className="font-heading text-lg text-offwhite md:text-2xl">
            {es ? 'Feliz Navidad desde Genius' : 'Merry Christmas from Genius'}
          </p>
          <p className="mt-0.5 text-xs tracking-wide text-gold md:text-sm">
            {es ? 'Que 2027 te lleve más lejos' : 'May 2027 take you further'}
          </p>
        </div>
        <a
          href={es ? '/evaluacion' : '/en/evaluation'}
          className="group ml-auto inline-flex items-center gap-1.5 rounded-full border border-gold/60 px-4 py-1.5 text-xs font-semibold text-gold transition-colors hover:bg-gold hover:text-teal-deep md:text-sm"
        >
          {es ? 'Evalúa tu perfil gratis' : 'Free profile assessment'}
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </div>
  )
}

/** Guirnalda de luces doradas bajo el menú. Titila suave; sin movimiento si se pidió reducirlo. */
export function ChristmasLights() {
  if (!CHRISTMAS_THEME) return null
  const W = 1200
  const SWAGS = 6
  const SAG = 26
  const sw = W / SWAGS
  const colors = ['#E3CD8B', '#C9A84C', '#F8F6F1', '#C13A3A', '#E3CD8B', '#C9A84C']
  let wire = `M 0 4`
  const bulbs: { x: number; y: number; c: string; i: number }[] = []
  let n = 0
  for (let k = 0; k < SWAGS; k++) {
    const x0 = k * sw
    const x1 = x0 + sw
    const cx = x0 + sw / 2
    wire += ` Q ${cx} ${4 + SAG * 2} ${x1} 4`
    for (let j = 1; j <= 4; j++) {
      const t = j / 5
      const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1
      const y = (1 - t) * (1 - t) * 4 + 2 * (1 - t) * t * (4 + SAG * 2) + t * t * 4
      bulbs.push({ x, y, c: colors[n % colors.length], i: n })
      n++
    }
  }
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-16 z-[5] h-14 overflow-hidden md:top-20"
    >
      <svg viewBox={`0 0 ${W} 60`} preserveAspectRatio="xMidYMin slice" className="size-full">
        <path d={wire} fill="none" stroke="#C9A84C" strokeOpacity="0.45" strokeWidth="1.2" />
        {bulbs.map((b) => (
          <g key={b.i} className="xmas-bulb" style={{ animationDelay: `${(b.i % 7) * 0.45}s` }}>
            <circle cx={b.x} cy={b.y + 5} r="9" fill={b.c} opacity="0.16" />
            <rect x={b.x - 1.6} y={b.y - 0.5} width="3.2" height="3.6" fill="#8a7230" />
            <ellipse cx={b.x} cy={b.y + 6} rx="3.3" ry="4.6" fill={b.c} />
          </g>
        ))}
      </svg>
      <style>{`
        @keyframes xmas-twinkle{0%,100%{opacity:.55}50%{opacity:1}}
        @keyframes xmas-rot{to{transform:rotate(360deg)}}
        .xmas-bulb{animation:xmas-twinkle 3.2s ease-in-out infinite}
        .xmas-spin{animation:xmas-rot 24s linear infinite}
        @media (prefers-reduced-motion: reduce){.xmas-bulb,.xmas-spin{animation:none}}
      `}</style>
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

    // Copo de 6 brazos con ramitas, dibujado una sola vez (radio 1)
    const flake = new Path2D()
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3
      const ca = Math.cos(a)
      const sa = Math.sin(a)
      flake.moveTo(0, 0)
      flake.lineTo(ca, sa)
      for (const t of [0.45, 0.72]) {
        const bx = ca * t
        const by = sa * t
        const l = 0.3
        for (const d of [-1, 1]) {
          const b = a + d * (Math.PI / 4)
          flake.moveTo(bx, by)
          flake.lineTo(bx + Math.cos(b) * l, by + Math.sin(b) * l)
        }
      }
    }
    const COUNT = 26
    const flakes = Array.from({ length: COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 5 + Math.random() * 8,
      v: 0.3 + Math.random() * 0.5,
      d: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.008,
      a: 0.35 + Math.random() * 0.4,
    }))

    let raf = 0
    let visible = true
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.lineCap = 'round'
      for (const f of flakes) {
        f.y += f.v
        f.d += 0.008
        f.x += Math.sin(f.d) * 0.3
        f.rot += f.vr
        if (f.y > h + f.r) {
          f.y = -f.r
          f.x = Math.random() * w
        }
        ctx.setTransform(f.r, 0, 0, f.r, f.x, f.y)
        ctx.rotate(f.rot)
        ctx.lineWidth = 1.3 / f.r
        ctx.strokeStyle = `rgba(248,246,241,${f.a})`
        ctx.stroke(flake)
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0)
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

/**
 * Gorro de Santa que abraza la curva del botón redondo de WhatsApp.
 * El dibujo está centrado en el círculo (radio 28): el borde blanco es un arco del mismo círculo.
 */
export function SantaHat() {
  if (!CHRISTMAS_THEME) return null
  return (
    <svg
      aria-hidden="true"
      viewBox="-28 -28 56 56"
      className="pointer-events-none absolute inset-0 z-10 size-full overflow-visible drop-shadow-md"
      style={{ transform: 'rotate(28deg)' }}
    >
      {/* cuerpo */}
      <path
        d="M -25.3 -21.2 C -24 -40, -8 -54, 14 -50 C 22 -48, 28 -44, 31 -38 C 30 -34, 27 -28, 25.3 -21.2 A 33 33 0 0 0 -25.3 -21.2 Z"
        fill="#A82B2B"
      />
      <path
        d="M -25.3 -21.2 C -24 -40, -8 -54, 14 -50 C 6 -40, -4 -30, -8 -23 A 33 33 0 0 0 -25.3 -21.2 Z"
        fill="#C13A3A"
        opacity=".6"
      />
      {/* ribete: franja de la misma curva del círculo */}
      <path
        d="M -21.7 -15.2 A 26.5 26.5 0 0 1 21.7 -15.2 L 27 -19 A 33 33 0 0 0 -27 -19 Z"
        fill="#F8F6F1"
        stroke="#F8F6F1"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* pompón */}
      <circle cx="31" cy="-37" r="4.6" fill="#F8F6F1" />
    </svg>
  )
}
