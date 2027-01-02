'use client'
import { useEffect, useRef, useSyncExternalStore } from 'react'
import { Bell, BellRing, Snowflake } from 'lucide-react'
import { CHRISTMAS_THEME, KINGS_THEME, NEWYEAR_THEME } from '@/lib/season'
import { KingsCrown } from './reyes'
import { PartyHat } from './newyear'
import { getServerState, getState, pause, play, subscribe } from '@/lib/xmas-audio'

/** Mismo nombre que usa SleighFlight para repetir el vuelo. */
const XMAS_FLIGHT_EVENT = 'xmas-flight'

/** Botón de campana: enciende o apaga la música de Navidad (y repite el vuelo del trineo al encenderla). */
function BellButton({ es }: { es: boolean }) {
  const { playing, blocked } = useSyncExternalStore(subscribe, getState, getServerState)
  const label = playing
    ? es ? 'Silenciar la música de Navidad' : 'Mute the Christmas music'
    : es ? 'Escuchar la música de Navidad' : 'Play the Christmas music'
  const onClick = async () => {
    if (playing) {
      pause()
      return
    }
    if (await play()) window.dispatchEvent(new Event(XMAS_FLIGHT_EVENT))
  }
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={playing}
      title={label}
      className={`relative inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-[#F4CF63]/70 text-[#F4CF63] transition-colors hover:bg-[#F4CF63] hover:text-[#7A141B] ${playing ? "bg-white/15" : ""}`}
    >
      {blocked && !playing && (
        <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full border border-gold/70" />
      )}
      {playing ? <BellRing className="size-4" /> : <Bell className="size-4" />}
    </button>
  )
}

/** Flor de Nochebuena (poinsettia) para las esquinas del letrero. */
function Poinsettia({ className = '' }: { className?: string }) {
  const petals = Array.from({ length: 8 }, (_, i) => i * 45)
  return (
    <svg viewBox="-50 -50 100 100" aria-hidden="true" className={className}>
      {petals.map((a) => (
        <path key={`b${a}`} d="M0 0 C-13 -14 -11 -36 0 -46 C11 -36 13 -14 0 0Z" transform={`rotate(${a + 22})`} fill="#8E1520" />
      ))}
      {petals.map((a) => (
        <path key={a} d="M0 0 C-11 -12 -9 -30 0 -38 C9 -30 11 -12 0 0Z" transform={`rotate(${a})`} fill="#C8283A" />
      ))}
      {petals.map((a) => (
        <path key={`v${a}`} d="M0 -4 L0 -30" transform={`rotate(${a})`} stroke="#8E1520" strokeWidth="1" opacity=".5" />
      ))}
      <circle r="6" fill="#E3B94F" />
      <circle cx="-2" cy="-2" r="1.6" fill="#4C8A3C" />
      <circle cx="2.4" cy="-1" r="1.6" fill="#4C8A3C" />
      <circle cx="0" cy="2.4" r="1.6" fill="#4C8A3C" />
    </svg>
  )
}

/** Arbolito con estrella y esferas. */
function MiniTree({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 80" aria-hidden="true" className={className}>
      <path d="M30 4 L33 12 L41 12 L35 17 L37 25 L30 20.5 L23 25 L25 17 L19 12 L27 12Z" fill="#F4CF63" />
      <path d="M30 14 C22 26 12 34 6 44 C16 46 44 46 54 44 C48 34 38 26 30 14Z" fill="#6E9A45" />
      <path d="M30 30 C20 42 8 52 2 64 C14 67 46 67 58 64 C52 52 40 42 30 30Z" fill="#7DAA50" />
      <rect x="26" y="64" width="8" height="10" rx="1" fill="#5A3A22" />
      <circle cx="22" cy="40" r="2.2" fill="#F4CF63" />
      <circle cx="38" cy="46" r="2.2" fill="#F8F6F1" />
      <circle cx="28" cy="56" r="2.2" fill="#F4CF63" />
      <circle cx="44" cy="60" r="2.2" fill="#F8F6F1" />
      <circle cx="16" cy="58" r="2.2" fill="#F8F6F1" />
    </svg>
  )
}

/** Luces diminutas que cuelgan por el borde superior del letrero. */
function CardLights() {
  const cols = ['#F4CF63', '#F8F6F1', '#F4CF63', '#FF9AA2']
  const n = 16
  const pts = Array.from({ length: n }, (_, i) => {
    const x = 20 + (i * 360) / (n - 1)
    const y = 6 + Math.sin((i / (n - 1)) * Math.PI * 3) * 3 + 6
    return { x, y, c: cols[i % cols.length], i }
  })
  const wire = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y - 3}`).join(' ')
  return (
    <svg viewBox="0 0 400 26" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-5 w-full md:h-6">
      <path d={wire} fill="none" stroke="#F4CF63" strokeOpacity=".55" strokeWidth="0.8" />
      {pts.map((p) => (
        <g key={p.i} className="xmas-bulb" style={{ animationDelay: `${(p.i % 5) * 0.5}s` }}>
          <circle cx={p.x} cy={p.y + 3} r="4.5" fill={p.c} opacity=".25" />
          <ellipse cx={p.x} cy={p.y + 3} rx="1.7" ry="2.4" fill={p.c} />
        </g>
      ))}
    </svg>
  )
}

/** Letrero de saludo: franja roja compacta (una sola línea) para no quitarle espacio al hero. */
export function ChristmasGreeting({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  if (!CHRISTMAS_THEME) return null
  const es = lang === 'es'
  return (
    <div className="mt-5 md:mt-6">
      <div className="relative inline-flex max-w-full items-center gap-3 overflow-hidden rounded-xl border border-[#F4CF63]/40 bg-gradient-to-br from-[#C42A33] via-[#A91F29] to-[#86171F] py-1.5 pl-3 pr-2 shadow-[0_6px_22px_rgba(134,23,31,0.4)] md:gap-4 md:pl-4 md:pr-2.5">
        <Snowflake aria-hidden="true" className="pointer-events-none absolute left-14 top-1 size-8 text-white/10" strokeWidth={1} />
        <Snowflake aria-hidden="true" className="pointer-events-none absolute right-28 -bottom-2 size-9 text-white/10" strokeWidth={1} />
        <Poinsettia className="pointer-events-none absolute -right-4 -top-5 size-14 rotate-12 opacity-90" />
        <Poinsettia className="pointer-events-none absolute -bottom-6 -left-5 size-12 -rotate-12 opacity-90" />

        <MiniTree className="relative z-[1] ml-3 h-9 w-7 shrink-0 drop-shadow md:ml-4 md:h-10 md:w-8" />
        <p className="relative z-[1] leading-none">
          <span className="hidden text-xs text-white/90 md:mr-2 md:inline">{es ? 'Te deseamos una' : 'We wish you a'}</span>
          <span className="font-heading text-lg font-bold italic text-[#F7D679] drop-shadow-[0_1px_0_rgba(0,0,0,0.25)] md:text-2xl">
            {es ? 'Feliz Navidad' : 'Merry Christmas'}
          </span>
        </p>
        <div className="relative z-[1] flex items-center gap-2">
          <BellButton es={es} />
        </div>
      </div>
    </div>
  )
}

/** Guirnalda de luces doradas bajo el menú. Titila suave; sin movimiento si se pidió reducirlo. */
export function ChristmasLights() {
  if (!CHRISTMAS_THEME && !NEWYEAR_THEME) return null
  const W = 1200
  const SWAGS = 6
  const SAG = 26
  const sw = W / SWAGS
  const colors = NEWYEAR_THEME
    ? ['#E3CD8B', '#C9A84C', '#F8F6F1', '#E3CD8B', '#C9A84C', '#F8F6F1']
    : ['#E3CD8B', '#C9A84C', '#F8F6F1', '#C13A3A', '#E3CD8B', '#C9A84C']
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
      className="pointer-events-none absolute inset-x-0 top-16 z-[5] h-[max(3.5rem,5vw)] overflow-hidden md:top-20"
    >
      <svg viewBox={`0 0 ${W} 60`} preserveAspectRatio="xMidYMin slice" className="size-full">
        <path d={wire} fill="none" stroke="#C9A84C" strokeOpacity="0.45" strokeWidth="1.2" />
        {bulbs.map((b) =>
          NEWYEAR_THEME ? (
            // foco apagado de fondo y, encima, el encendido que parpadea por grupos alternos
            <g key={b.i}>
              <rect x={b.x - 1.6} y={b.y - 0.5} width="3.2" height="3.6" fill="#8a7230" />
              <ellipse cx={b.x} cy={b.y + 6} rx="3.3" ry="4.6" fill={b.c} opacity="0.28" />
              <g className="ny-blink" style={{ animationDelay: `${-(b.i % 3) * 0.6}s` }}>
                <circle cx={b.x} cy={b.y + 6} r="13" fill={b.c} opacity="0.14" />
                <circle cx={b.x} cy={b.y + 6} r="8" fill={b.c} opacity="0.28" />
                <ellipse cx={b.x} cy={b.y + 6} rx="3.5" ry="4.8" fill={b.c} />
                <ellipse cx={b.x} cy={b.y + 6.4} rx="1.6" ry="2.4" fill="#FFFDF2" />
              </g>
            </g>
          ) : (
            <g key={b.i} className="xmas-bulb" style={{ animationDelay: `${(b.i % 7) * 0.45}s` }}>
              <circle cx={b.x} cy={b.y + 5} r="9" fill={b.c} opacity="0.16" />
              <rect x={b.x - 1.6} y={b.y - 0.5} width="3.2" height="3.6" fill="#8a7230" />
              <ellipse cx={b.x} cy={b.y + 6} rx="3.3" ry="4.6" fill={b.c} />
            </g>
          ),
        )}
      </svg>
      <style>{`
        @keyframes xmas-twinkle{0%,100%{opacity:.55}50%{opacity:1}}
        @keyframes xmas-rot{to{transform:rotate(360deg)}}
        .xmas-bulb{animation:xmas-twinkle 3.2s ease-in-out infinite}
        .xmas-spin{animation:xmas-rot 24s linear infinite}
        @keyframes ny-blink{0%,42%{opacity:1}52%,90%{opacity:0}100%{opacity:1}}
        .ny-blink{animation:ny-blink 1.8s linear infinite}
        @media (prefers-reduced-motion: reduce){.xmas-bulb,.xmas-spin,.ny-blink{animation:none}}
      `}</style>
    </div>
  )
}

/** Brillos dorados muy suaves y desenfocados (estáticos, sin peso). */
export function ChristmasGlow() {
  if (!CHRISTMAS_THEME && !NEWYEAR_THEME) return null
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

/** Nieve ligera (menos copos en celular), se apaga con "reducir movimiento" y cuando no se ve. */
export function ChristmasSnow() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!CHRISTMAS_THEME) return
    const canvas = ref.current
    if (!canvas) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (calm.matches) return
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
    const COUNT = window.matchMedia('(min-width: 1024px)').matches ? 26 : 16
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
      className="pointer-events-none absolute inset-0 size-full"
    />
  )
}

/**
 * Gorro de duende (imagen del cliente) puesto sobre el botón redondo de WhatsApp.
 * El borde curvo del gorro abraza la parte alta del círculo; el cascabel queda a la derecha.
 */
export function SantaHat() {
  if (KINGS_THEME) return <KingsCrown />
  if (NEWYEAR_THEME) return <PartyHat />
  if (!CHRISTMAS_THEME) return null
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/gorro-duende.webp"
      alt=""
      aria-hidden="true"
      width={192}
      height={161}
      className="pointer-events-none absolute left-1/2 top-0 z-10 w-[64px] max-w-none drop-shadow"
      style={{ transform: 'translate(-45%, -63%) rotate(4deg)', transformOrigin: '45% 77%' }}
    />
  )
}

/** Reno en pleno salto, mira a la derecha, centrado en el cuerpo. Las patas se mueven solas (SMIL). */
function Reindeer({ rudolph = false, phase = 0 }: { rudolph?: boolean; phase?: number }) {
  const body = '#8A5A3B'
  const dark = '#6A4129'
  const swing = (cx: number, cy: number, from: number, to: number) => (
    <animateTransform
      attributeName="transform"
      type="rotate"
      values={`${from} ${cx} ${cy};${to} ${cx} ${cy};${from} ${cx} ${cy}`}
      dur="0.75s"
      begin={`-${phase}s`}
      repeatCount="indefinite"
    />
  )
  return (
    <g transform="scale(1.15)">
      {/* patas delanteras (se estiran hacia adelante) */}
      <g>
        {swing(8, 5, -14, 16)}
        <path d="M 9 5 L 23 9 M 5 6 L 18 14" stroke={dark} strokeWidth="3" strokeLinecap="round" fill="none" />
        <circle cx="23.4" cy="9.2" r="1.9" fill="#2B1B12" />
        <circle cx="18.2" cy="14.2" r="1.9" fill="#2B1B12" />
      </g>
      {/* patas traseras (se estiran hacia atrás) */}
      <g>
        {swing(-6, 5, 14, -16)}
        <path d="M -8 5 L -23 9 M -4 6 L -17 14" stroke={dark} strokeWidth="3" strokeLinecap="round" fill="none" />
        <circle cx="-23.4" cy="9.2" r="1.9" fill="#2B1B12" />
        <circle cx="-17.2" cy="14.2" r="1.9" fill="#2B1B12" />
      </g>
      <circle cx="-17" cy="-4" r="2.6" fill="#F8F6F1" />
      <ellipse cx="0" cy="0" rx="17" ry="8.5" fill={body} />
      <ellipse cx="-2" cy="3" rx="12" ry="4" fill="#A87450" opacity=".55" />
      <path d="M 8 -6 L 17 -17 L 24 -12 L 15 4 Z" fill={body} />
      <ellipse cx="25" cy="-15.5" rx="7.2" ry="4.7" transform="rotate(16 25 -15.5)" fill={body} />
      <ellipse cx="31" cy="-13.4" rx="3.6" ry="3" fill={dark} />
      <path d="M 20.5 -19.5 L 18.5 -26 L 24.5 -21 Z" fill={dark} />
      <circle cx="26" cy="-17.6" r="1" fill="#1A1A1A" />
      <path
        d="M 22 -20 L 19.5 -29 M 19.5 -29 L 15.5 -31 M 19.5 -29 L 21.5 -34.5 M 26 -20 L 26 -28.5 M 26 -28.5 L 30.5 -30.5 M 26 -28.5 L 24 -34"
        stroke="#D9B96A"
        strokeWidth="1.7"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M 10 -5 C 8 0, 8 4, 10 7" stroke="#C9A84C" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {rudolph && (
        <g>
          <circle className="xmas-nose" cx="34" cy="-12.6" r="9" fill="url(#xmas-nose-g)" />
          <circle className="xmas-nose-core" cx="34" cy="-12.6" r="2.9" fill="#FF3B3B" />
          <circle cx="33.2" cy="-13.4" r="0.9" fill="#FFD6D6" />
        </g>
      )}
    </g>
  )
}

/** Trineo de Santa (centrado en 0,0, mira a la derecha, ~120 de ancho). */
function Sleigh() {
  return (
    <g>
      <path d="M -54 30 L 38 30 C 54 30 62 24 60 12 C 58 20 52 22 46 22" fill="none" stroke="#C9A84C" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M -26 14 L -28 30 M 18 14 L 16 30" stroke="#C9A84C" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="-44" y="-22" width="20" height="18" rx="2" fill="#F8F6F1" />
      <rect x="-36" y="-22" width="4" height="18" fill="#B02A30" />
      <rect x="-44" y="-15" width="20" height="4" fill="#B02A30" />
      <rect x="-22" y="-32" width="16" height="28" rx="2" fill="#C9A84C" />
      <rect x="-16" y="-32" width="4" height="28" fill="#B02A30" />
      <path d="M -14 -32 C -20 -40 -8 -40 -14 -32 M -14 -32 C -8 -40 -20 -40 -14 -32" fill="none" stroke="#B02A30" strokeWidth="2" />
      <rect x="2" y="-24" width="20" height="22" rx="8" fill="#B02A30" />
      <circle cx="12" cy="-29" r="6.4" fill="#E9C7A4" />
      <path d="M 6.2 -26.6 C 7 -17.5 17 -17.5 17.8 -26.6 C 15 -23.6 9 -23.6 6.2 -26.6 Z" fill="#F8F6F1" />
      <path d="M 5.4 -31.6 C 4.6 -41 12 -46 18 -42.4 C 21.4 -40.4 22.4 -37 21.4 -34.6 L 18.6 -31.6 Z" fill="#B02A30" />
      <rect x="4.4" y="-33.6" width="15.2" height="3.6" rx="1.8" fill="#F8F6F1" />
      <circle cx="22" cy="-37.4" r="2.8" fill="#F8F6F1" />
      <path
        d="M -56 -20 C -60 -2 -52 16 -30 20 L 36 20 C 52 20 58 6 62 -16 C 54 -8 48 -6 38 -6 L -34 -6 C -46 -6 -52 -12 -56 -20 Z"
        fill="#B02A30"
      />
      <path d="M -34 -6 L 38 -6" stroke="#C9A84C" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M -40 8 C -20 14 20 14 44 6" fill="none" stroke="#C9A84C" strokeWidth="1.4" opacity=".8" strokeLinecap="round" />
    </g>
  )
}

/**
 * Equipo completo: trineo + 3 renos con Rudolf al frente.
 * Cada pieza lleva data-part y data-off (distancia detrás de Rudolf, en unidades del dibujo):
 * el Hero coloca cada una en su propio punto de la ruta, así el tiro se curva y se mece como un trineo real.
 */
export const TEAM_SCALE = 0.7
export const TEAM_PARTS = [
  { id: 'rudolph', off: 0 },
  { id: 'r2', off: 62 },
  { id: 'r1', off: 124 },
  { id: 'sleigh', off: 236 },
] as const

export function SantaSleigh() {
  return (
    <g>
      <defs>
        <radialGradient id="xmas-nose-g">
          <stop offset="0" stopColor="#FF2D2D" stopOpacity=".95" />
          <stop offset="0.45" stopColor="#FF2D2D" stopOpacity=".35" />
          <stop offset="1" stopColor="#FF2D2D" stopOpacity="0" />
        </radialGradient>
      </defs>
      <style>{`
        @keyframes xmas-blink{0%,100%{opacity:.25}15%{opacity:1}30%{opacity:.4}50%{opacity:1}70%{opacity:.3}85%{opacity:.9}}
        @keyframes xmas-core{0%,100%{fill:#B71C1C}15%,50%,85%{fill:#FF4D4D}30%,70%{fill:#D32F2F}}
        .xmas-nose{animation:xmas-blink 1.1s ease-in-out infinite}
        .xmas-nose-core{animation:xmas-core 1.1s ease-in-out infinite}
        @media (prefers-reduced-motion: reduce){.xmas-nose,.xmas-nose-core{animation:none}}
      `}</style>
      {[0, 1, 2].map((n) => (
        <line key={n} data-rein={n} stroke="#C9A84C" strokeWidth="1.2" strokeLinecap="round" />
      ))}
      <g data-part="sleigh">
        <Sleigh />
      </g>
      <g data-part="r1">
        <Reindeer phase={0.35} />
      </g>
      <g data-part="r2">
        <Reindeer phase={0} />
      </g>
      <g data-part="rudolph">
        <Reindeer rudolph phase={0.5} />
      </g>
    </g>
  )
}
