'use client'
import { useEffect, useRef, useState } from 'react'
import { Sparkles } from 'lucide-react'
import { NEWYEAR_THEME } from '@/lib/season'

/** Medianoche del 1 de enero de 2027 en Honduras (UTC-6, sin horario de verano). */
const NEW_YEAR_UTC = Date.UTC(2027, 0, 1, 6, 0, 0)

function useCountdown() {
  const [left, setLeft] = useState<number | null>(null)
  useEffect(() => {
    const tick = () => setLeft(NEW_YEAR_UTC - Date.now())
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])
  return left
}

const pad = (n: number) => String(n).padStart(2, '0')

/** Franja de saludo de una sola línea, con cuenta regresiva hasta la medianoche del 1 de enero. */
export function NewYearGreeting({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const left = useCountdown()
  if (!NEWYEAR_THEME) return null
  const es = lang === 'es'

  let chip: string
  if (left === null) chip = '-- : -- : -- : --'
  else if (left <= 0) chip = es ? '¡Ya es 2027!' : "It's 2027!"
  else {
    const s = Math.floor(left / 1000)
    chip = `${Math.floor(s / 86400)}d ${pad(Math.floor((s % 86400) / 3600))}h ${pad(Math.floor((s % 3600) / 60))}m ${pad(s % 60)}s`
  }

  return (
    <div className="mt-5 md:mt-6">
      <div className="relative inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-1 overflow-hidden rounded-xl border border-[#C9A84C]/50 bg-gradient-to-br from-[#1F4A4A] via-[#163838] to-[#0F2C2C] py-2 pl-3 pr-3 shadow-[0_6px_22px_rgba(201,168,76,0.18)] md:gap-x-4 md:pl-4 md:pr-4">
        <Sparkles aria-hidden="true" className="relative z-[1] size-4 shrink-0 text-[#E3CD8B] md:size-5" />
        <p className="relative z-[1] leading-none">
          <span className="hidden text-xs text-white/80 md:mr-2 md:inline">{es ? 'Te deseamos un' : 'We wish you a'}</span>
          <span className="font-heading text-lg font-bold italic text-[#E3CD8B] md:text-2xl">
            {es ? 'Feliz Año Nuevo' : 'Happy New Year'}
          </span>{' '}
          <span className="font-heading text-lg font-bold text-[#C9A84C] md:text-2xl">2027</span>
        </p>
        <span
          aria-label={es ? 'Cuenta regresiva hacia el año nuevo' : 'Countdown to the new year'}
          className="relative z-[1] inline-flex min-w-[8.5rem] justify-center rounded-full border border-[#C9A84C]/50 px-3 py-1 text-xs font-semibold tabular-nums tracking-wide text-[#E3CD8B]"
        >
          {chip}
        </span>
      </div>
    </div>
  )
}

/** Destellos de 4 puntas y confeti dorado muy fino. Se apaga con "reducir movimiento" y cuando no se ve. */
export function NewYearSparkles() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!NEWYEAR_THEME) return
    const canvas = ref.current
    if (!canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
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

    // Estrella de 4 puntas (radio 1), dibujada una sola vez
    const star = new Path2D()
    star.moveTo(0, -1)
    star.quadraticCurveTo(0.12, -0.12, 1, 0)
    star.quadraticCurveTo(0.12, 0.12, 0, 1)
    star.quadraticCurveTo(-0.12, 0.12, -1, 0)
    star.quadraticCurveTo(-0.12, -0.12, 0, -1)

    const big = window.matchMedia('(min-width: 1024px)').matches
    const colors = ['227,205,139', '201,168,76', '248,246,241']
    const sparks = Array.from({ length: big ? 14 : 8 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 4 + Math.random() * 7,
      p: Math.random() * Math.PI * 2,
      s: 0.012 + Math.random() * 0.02,
      c: colors[Math.floor(Math.random() * colors.length)],
    }))
    const confetti = Array.from({ length: big ? 24 : 14 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      w: 2 + Math.random() * 3,
      h: 4 + Math.random() * 5,
      v: 0.35 + Math.random() * 0.5,
      d: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.04,
      a: 0.35 + Math.random() * 0.4,
      c: colors[Math.floor(Math.random() * colors.length)],
    }))

    let raf = 0
    let visible = true
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const c of confetti) {
        c.y += c.v
        c.d += 0.01
        c.x += Math.sin(c.d) * 0.4
        c.rot += c.vr
        if (c.y > h + 10) {
          c.y = -10
          c.x = Math.random() * w
        }
        ctx.setTransform(Math.cos(c.rot), Math.sin(c.rot), -Math.sin(c.rot), Math.cos(c.rot), c.x, c.y)
        ctx.fillStyle = `rgba(${c.c},${c.a})`
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h)
      }
      for (const s of sparks) {
        s.p += s.s
        const a = Math.max(0, Math.sin(s.p))
        if (a <= 0.02) {
          if (Math.sin(s.p - s.s) > 0) {
            s.x = Math.random() * w
            s.y = Math.random() * h
          }
          continue
        }
        ctx.setTransform(s.r * a, 0, 0, s.r * a, s.x, s.y)
        ctx.fillStyle = `rgba(${s.c},${0.25 + a * 0.6})`
        ctx.fill(star)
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

  if (!NEWYEAR_THEME) return null
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
}

/* ── Vuelo del avión dorado con cinta "2027" ───────────────────────────── */
const FLIGHT_PATH = 'M -40 470 C 260 500 420 150 760 190 C 990 216 1100 100 1270 20'
const FLIGHT_DELAY_MS = 600
const FLIGHT_DURATION_MS = 4200
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export function NewYearFlight() {
  const pathRef = useRef<SVGPathElement>(null)
  const trailRef = useRef<SVGPathElement>(null)
  const planeRef = useRef<SVGGElement>(null)

  useEffect(() => {
    if (!NEWYEAR_THEME) return
    const path = pathRef.current
    const trail = trailRef.current
    const plane = planeRef.current
    if (!path || !trail || !plane) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const total = path.getTotalLength()
    trail.style.strokeDasharray = `${total}`
    trail.style.strokeDashoffset = `${total}`
    const place = (p: number) => {
      const len = total * p
      const a = path.getPointAtLength(len)
      const b = path.getPointAtLength(Math.min(len + 1, total))
      const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI
      plane.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${angle + 90}) scale(2.4) translate(-12 -12)`)
      trail.style.strokeDashoffset = `${total * (1 - p)}`
    }

    let raf = 0
    let startTime: number | null = null
    const tick = (now: number) => {
      if (startTime === null) startTime = now
      const t = Math.min((now - startTime) / FLIGHT_DURATION_MS, 1)
      place(easeInOutCubic(t))
      if (t < 1) raf = requestAnimationFrame(tick)
      else {
        plane.style.transition = 'opacity 0.5s ease'
        plane.style.opacity = '0'
        trail.style.transition = 'opacity 1.4s ease'
        trail.style.opacity = '0'
      }
    }
    place(0)
    const timer = window.setTimeout(() => {
      plane.style.opacity = '1'
      raf = requestAnimationFrame(tick)
    }, FLIGHT_DELAY_MS)
    return () => {
      window.clearTimeout(timer)
      cancelAnimationFrame(raf)
    }
  }, [])

  if (!NEWYEAR_THEME) return null
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="ny-flight-trail" gradientUnits="userSpaceOnUse" x1="0" y1="470" x2="1270" y2="20">
          <stop offset="0" stopColor="#C9A84C" stopOpacity="0" />
          <stop offset="0.5" stopColor="#C9A84C" stopOpacity="0.7" />
          <stop offset="1" stopColor="#E3CD8B" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <path ref={pathRef} d={FLIGHT_PATH} fill="none" stroke="none" />
      <path
        ref={trailRef}
        d={FLIGHT_PATH}
        fill="none"
        stroke="url(#ny-flight-trail)"
        strokeWidth="1.6"
        strokeLinecap="round"
        style={{ strokeDasharray: 4000, strokeDashoffset: 4000 }}
      />
      <g ref={planeRef} style={{ opacity: 0 }}>
        <path
          d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"
          fill="#C9A84C"
        />
        {/* Cinta que arrastra el avión: +x apunta en el sentido del vuelo */}
        <g transform="translate(12 27) rotate(-90)">
          <line x1="5" y1="0" x2="-4" y2="0" stroke="#C9A84C" strokeWidth="0.5" />
          <polygon points="-4,-4.6 -38,-4.6 -33,0 -38,4.6 -4,4.6" fill="#E3CD8B" />
          <polygon points="-4,-4.6 -38,-4.6 -38,-3.7 -4,-3.7" fill="#C9A84C" />
          <polygon points="-4,3.7 -38,3.7 -38,4.6 -4,4.6" fill="#C9A84C" />
          <text x="-19" y="2.3" textAnchor="middle" fontSize="6.6" fontWeight="700" letterSpacing="0.6" fill="#1A3A3A" fontFamily="Georgia, serif">
            2027
          </text>
        </g>
      </g>
    </svg>
  )
}

/** Gorrito de fiesta dorado sobre el botón redondo de WhatsApp. */
export function PartyHat() {
  if (!NEWYEAR_THEME) return null
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 52"
      width={34}
      height={44}
      className="pointer-events-none absolute left-1/2 top-0 z-10 max-w-none drop-shadow"
      style={{ transform: 'translate(-50%, -80%) rotate(14deg)', transformOrigin: '50% 100%' }}
    >
      <defs>
        <linearGradient id="ph-g" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#B8952F" />
          <stop offset="0.5" stopColor="#E9D48A" />
          <stop offset="1" stopColor="#B8952F" />
        </linearGradient>
      </defs>
      <path d="M20 6 L36 46 Q20 52 4 46 Z" fill="url(#ph-g)" />
      <path d="M13.5 24 Q20 27 26.5 24 L28.4 29 Q20 32.4 11.6 29 Z" fill="#F8F6F1" opacity=".9" />
      <path d="M9.6 36 Q20 40 30.4 36 L32.2 41 Q20 45 7.8 41 Z" fill="#F8F6F1" opacity=".9" />
      <circle cx="20" cy="6" r="4.2" fill="#F8F6F1" />
      <circle cx="18.6" cy="4.8" r="1.2" fill="#fff" />
    </svg>
  )
}
