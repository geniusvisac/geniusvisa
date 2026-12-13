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
 * Gorro de Santa que abraza la curva del botón de WhatsApp.
 * Referencias: ribete esponjoso con ondulaciones, pliegue en la tela y punta que cae por el peso del pompón.
 * Dibujo centrado en el círculo (radio 28).
 */
export function SantaHat() {
  if (!CHRISTMAS_THEME) return null
  return (
    <svg
      aria-hidden="true"
      viewBox="-28 -28 56 56"
      className="pointer-events-none absolute inset-0 z-10 size-full overflow-visible drop-shadow"
      style={{ transform: 'rotate(18deg)' }}
    >
      <defs>
        <linearGradient id="xmas-hat-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D8403F" />
          <stop offset="1" stopColor="#8A1D25" />
        </linearGradient>
        <radialGradient id="xmas-pom-g" cx="0.38" cy="0.32" r="0.8">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#DDD7C8" />
        </radialGradient>
      </defs>
      {/* cuerpo: cono ancho que cae hacia la derecha */}
      <path
        d="M -17.2 -24.6 C -17 -41, -3 -53, 12 -50.5 C 25 -48, 35 -40, 37 -25 C 31 -33, 25 -33, 19.3 -23 A 30 30 0 0 0 -17.2 -24.6 Z"
        fill="url(#xmas-hat-g)"
      />
      {/* pliegue de la tela */}
      <path d="M 4 -49 C 8 -42, 10 -36, 8.5 -28" fill="none" stroke="#6E1219" strokeOpacity=".55" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M -13 -30 C -11 -41, -3 -49, 5 -50 C -2 -43, -5 -35, -6 -26 Z" fill="#fff" opacity=".16" />
      {/* ribete esponjoso, siguiendo el círculo */}
      <path d="M -21 -20.4 A 29.3 29.3 0 0 1 22.2 -19.1 L 18.7 -16 A 25 25 0 0 0 -17.4 -17.6 Z" fill="#F8F6F1" />
      <g fill="#F8F6F1">
      <circle cx="-22.11" cy="-19.22" r="3.5" />
      <circle cx="-17.81" cy="-23.26" r="3.5" />
      <circle cx="-12.79" cy="-26.36" r="3.5" />
      <circle cx="-7.25" cy="-28.39" r="3.5" />
      <circle cx="-1.42" cy="-29.27" r="3.5" />
      <circle cx="4.47" cy="-28.96" r="3.5" />
      <circle cx="10.18" cy="-27.47" r="3.5" />
      <circle cx="15.48" cy="-24.88" r="3.5" />
      <circle cx="20.15" cy="-21.27" r="3.5" />
      <circle cx="24.0" cy="-16.81" r="3.5" />
      </g>
      {/* pompón con textura */}
      <g fill="url(#xmas-pom-g)">
        <circle cx="37" cy="-22" r="4.4" />
        <circle cx="34.2" cy="-23.6" r="2.4" />
        <circle cx="39.6" cy="-23.4" r="2.2" />
        <circle cx="36.6" cy="-18.6" r="2.4" />
      </g>
    </svg>
  )
}

/** Reno en pleno salto, mira a la derecha (~55 de largo). Rudolf lleva la nariz roja encendida. */
function Reindeer({ x, y, rudolph = false }: { x: number; y: number; rudolph?: boolean }) {
  const body = '#8A5A3B'
  const dark = '#6A4129'
  return (
    <g transform={`translate(${x} ${y}) scale(1.15)`}>
      {/* patas en salto, con pezuñas */}
      <path d="M 9 5 L 23 9 M 5 6 L 18 14 M -8 5 L -23 9 M -4 6 L -17 14" stroke={dark} strokeWidth="3" strokeLinecap="round" fill="none" />
      <g fill="#2B1B12">
        <circle cx="23.4" cy="9.2" r="1.9" />
        <circle cx="18.2" cy="14.2" r="1.9" />
        <circle cx="-23.4" cy="9.2" r="1.9" />
        <circle cx="-17.2" cy="14.2" r="1.9" />
      </g>
      {/* cola */}
      <circle cx="-17" cy="-4" r="2.6" fill="#F8F6F1" />
      {/* cuerpo y cuello corto */}
      <ellipse cx="0" cy="0" rx="17" ry="8.5" fill={body} />
      <ellipse cx="-2" cy="3" rx="12" ry="4" fill="#A87450" opacity=".55" />
      <path d="M 8 -6 L 17 -17 L 24 -12 L 15 4 Z" fill={body} />
      {/* cabeza hacia adelante */}
      <ellipse cx="25" cy="-15.5" rx="7.2" ry="4.7" transform="rotate(16 25 -15.5)" fill={body} />
      <ellipse cx="31" cy="-13.4" rx="3.6" ry="3" fill={dark} />
      <path d="M 20.5 -19.5 L 18.5 -26 L 24.5 -21 Z" fill={dark} />
      <circle cx="26" cy="-17.6" r="1" fill="#1A1A1A" />
      {/* astas */}
      <path
        d="M 22 -20 L 19.5 -29 M 19.5 -29 L 15.5 -31 M 19.5 -29 L 21.5 -34.5 M 26 -20 L 26 -28.5 M 26 -28.5 L 30.5 -30.5 M 26 -28.5 L 24 -34"
        stroke="#D9B96A"
        strokeWidth="1.7"
        strokeLinecap="round"
        fill="none"
      />
      {/* arnés dorado */}
      <path d="M 10 -5 C 8 0, 8 4, 10 7" stroke="#C9A84C" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {rudolph && (
        <g>
          <circle className="xmas-nose" cx="34" cy="-12.6" r="8" fill="url(#xmas-nose-g)" />
          <circle cx="34" cy="-12.6" r="2.8" fill="#FF3B3B" />
          <circle cx="33.2" cy="-13.4" r="0.9" fill="#FFD6D6" />
        </g>
      )}
    </g>
  )
}

/** Trineo de Santa rojo con tres renos; Rudolf al frente (mira a la derecha, centrado en 0,0). */
export function SantaSleigh() {
  return (
    <g transform="translate(-100 0)">
      <defs>
        <radialGradient id="xmas-nose-g">
          <stop offset="0" stopColor="#FF2D2D" stopOpacity=".95" />
          <stop offset="0.45" stopColor="#FF2D2D" stopOpacity=".35" />
          <stop offset="1" stopColor="#FF2D2D" stopOpacity="0" />
        </radialGradient>
      </defs>
      <style>{`
        @keyframes xmas-nose{0%,100%{opacity:.55}50%{opacity:1}}
        .xmas-nose{animation:xmas-nose 1.4s ease-in-out infinite}
        @media (prefers-reduced-motion: reduce){.xmas-nose{animation:none}}
      `}</style>
      {/* riendas doradas hasta Rudolf */}
      <path d="M 60 -6 C 100 -10, 160 -4, 232 -10" stroke="#C9A84C" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <Reindeer x={116} y={-4} />
      <Reindeer x={176} y={-9} />
      <Reindeer x={236} y={-4} rudolph />
      {/* patín dorado con voluta al frente */}
      <path d="M -54 30 L 38 30 C 54 30 62 24 60 12 C 58 20 52 22 46 22" fill="none" stroke="#C9A84C" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M -26 14 L -28 30 M 18 14 L 16 30" stroke="#C9A84C" strokeWidth="2.6" strokeLinecap="round" />
      {/* regalos */}
      <rect x="-44" y="-22" width="20" height="18" rx="2" fill="#F8F6F1" />
      <rect x="-36" y="-22" width="4" height="18" fill="#B02A30" />
      <rect x="-44" y="-15" width="20" height="4" fill="#B02A30" />
      <rect x="-22" y="-32" width="16" height="28" rx="2" fill="#C9A84C" />
      <rect x="-16" y="-32" width="4" height="28" fill="#B02A30" />
      <path d="M -14 -32 C -20 -40 -8 -40 -14 -32 M -14 -32 C -8 -40 -20 -40 -14 -32" fill="none" stroke="#B02A30" strokeWidth="2" />
      {/* Santa */}
      <rect x="2" y="-24" width="20" height="22" rx="8" fill="#B02A30" />
      <circle cx="12" cy="-29" r="6.4" fill="#E9C7A4" />
      <path d="M 6.2 -26.6 C 7 -17.5 17 -17.5 17.8 -26.6 C 15 -23.6 9 -23.6 6.2 -26.6 Z" fill="#F8F6F1" />
      <path d="M 5.4 -31.6 C 4.6 -41 12 -46 18 -42.4 C 21.4 -40.4 22.4 -37 21.4 -34.6 L 18.6 -31.6 Z" fill="#B02A30" />
      <rect x="4.4" y="-33.6" width="15.2" height="3.6" rx="1.8" fill="#F8F6F1" />
      <circle cx="22" cy="-37.4" r="2.8" fill="#F8F6F1" />
      {/* cuerpo del trineo */}
      <path
        d="M -56 -20 C -60 -2 -52 16 -30 20 L 36 20 C 52 20 58 6 62 -16 C 54 -8 48 -6 38 -6 L -34 -6 C -46 -6 -52 -12 -56 -20 Z"
        fill="#B02A30"
      />
      <path d="M -34 -6 L 38 -6" stroke="#C9A84C" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M -40 8 C -20 14 20 14 44 6" fill="none" stroke="#C9A84C" strokeWidth="1.4" opacity=".8" strokeLinecap="round" />
    </g>
  )
}
