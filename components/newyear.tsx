'use client'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Bell, BellRing } from 'lucide-react'
import { HONDURAS_PLANE, NEWYEAR_MUSIC, NEWYEAR_THEME } from '@/lib/season'
import { getServerState, getState, pause, play, subscribe, tryAutoplay } from '@/lib/xmas-audio'

/** Medianoche del 1 de enero de 2027 en Honduras (UTC-6, sin horario de verano). */
const NEW_YEAR_UTC = Date.UTC(2027, 0, 1, 6, 0, 0)
const IMG = '/images/ano-nuevo'
// Dos tamaños: el navegador baja el que corresponde a la pantalla.
const RELOJ_SET = `${IMG}/reloj-regalos-480.webp 480w, ${IMG}/reloj-regalos-680.webp 680w`

const GOLD_TEXT =
  'bg-[linear-gradient(180deg,#FFF1BF_0%,#E9C765_45%,#B8862B_100%)] bg-clip-text text-transparent'

const pad = (n: number) => String(n).padStart(2, '0')
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Espera a que la página termine de cargar, para que la animación no compita con el contenido. */
function afterLoad(run: () => void, delay: number) {
  let timer = 0
  const go = () => {
    timer = window.setTimeout(run, delay)
  }
  if (document.readyState === 'complete') go()
  else window.addEventListener('load', go, { once: true })
  return () => {
    window.clearTimeout(timer)
    window.removeEventListener('load', go)
  }
}

/** Campana: enciende o apaga la música. Late cuando el navegador bloqueó el sonido automático. */
export function MusicButton({ es }: { es: boolean }) {
  const { playing, blocked } = useSyncExternalStore(subscribe, getState, getServerState)
  useEffect(() => afterLoad(() => void tryAutoplay(), 600), [])
  const label = playing ? (es ? 'Silenciar la música' : 'Mute the music') : es ? 'Escuchar la música' : 'Play the music'
  return (
    <button
      type="button"
      onClick={() => (playing ? pause() : void play())}
      aria-label={label}
      aria-pressed={playing}
      title={label}
      className={`relative inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E3BE5A]/70 text-[#F3DC93] transition-colors hover:bg-[#E3BE5A] hover:text-[#122a2a] ${playing ? 'bg-[#E3BE5A]/25' : ''}`}
    >
      {blocked && !playing && (
        <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full border border-[#E3BE5A]/70" />
      )}
      {playing ? <BellRing className="size-4" /> : <Bell className="size-4" />}
    </button>
  )
}

/** Saludo con cuenta regresiva hasta la medianoche del 1 de enero. */
export function NewYearGreeting({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const [left, setLeft] = useState<number | null>(null)
  useEffect(() => {
    if (!NEWYEAR_THEME) return
    const tick = () => setLeft(NEW_YEAR_UTC - Date.now())
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])
  if (!NEWYEAR_THEME) return null

  const es = lang === 'es'
  const arrived = left !== null && left <= 0
  const s = left === null ? 0 : Math.max(0, Math.floor(left / 1000))
  const parts = [
    { v: String(Math.floor(s / 86400)), l: es ? 'días' : 'days' },
    { v: pad(Math.floor((s % 86400) / 3600)), l: es ? 'horas' : 'hours' },
    { v: pad(Math.floor((s % 3600) / 60)), l: 'min' },
    { v: pad(s % 60), l: es ? 'seg' : 'sec' },
  ]

  return (
    <div className="mt-6">
      <div className="inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-3 rounded-2xl border border-[#E3BE5A]/45 bg-[#0D2222]/80 px-5 py-3 shadow-[0_10px_34px_rgba(0,0,0,0.35)]">
        <p className="flex items-baseline gap-x-3 leading-none">
          <span className="font-heading text-xl italic text-[#F8F6F1] md:text-2xl">
            {es ? '¡Feliz Año Nuevo!' : 'Happy New Year!'}
          </span>
          <span className={`font-heading text-4xl font-bold ${GOLD_TEXT}`}>2027</span>
        </p>
        {/* Cuenta y campana van juntas: la campana nunca cae sola a otra línea */}
        <div className="flex items-center gap-2.5">
          {!arrived && (
            <div
              role="timer"
              aria-label={es ? 'Cuenta regresiva hacia el Año Nuevo' : 'Countdown to the New Year'}
              className="flex gap-1.5"
            >
              {parts.map((p) => (
                <span
                  key={p.l}
                  className="flex w-11 flex-col lg:w-10 items-center rounded-lg border border-[#E3BE5A]/30 bg-[#1F4A4A]/70 py-1.5"
                >
                  <span className="text-base font-bold leading-none tabular-nums text-[#F3DC93]">
                    {left === null ? '--' : p.v}
                  </span>
                  <span className="mt-1 text-[10px] leading-none text-[#F8F6F1]/75">{p.l}</span>
                </span>
              ))}
            </div>
          )}
          {NEWYEAR_MUSIC && <MusicButton es={es} />}
        </div>
      </div>
    </div>
  )
}

/* ── Fuegos artificiales ───────────────────────────────────────────────── */
type Spark = { vx: number; vy: number; life: number; tw: number }
type Burst = { x: number; y: number; t0: number; c: string; g: number; k: number; r: number; sparks: Spark[] }
type Rocket = { x0: number; x: number; y: number; t0: number; dur: number; big: boolean }

const PALETTE = ['255,214,120', '255,228,170', '255,198,92', '255,240,205', '150,236,212']
const TRAIL = 7

export function NewYearFireworks() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!NEWYEAR_THEME || calm()) return
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let w = 0
    let h = 0
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    let bursts: Burst[] = []
    let rockets: Rocket[] = []
    let clock = 0 // segundos de animación (se detiene cuando no se ve)
    let nextAt = 0
    let side = 0
    const rnd = (a: number, b: number) => a + Math.random() * (b - a)

    const launch = (big: boolean) => {
      // alterna zonas para que no caigan todos en el mismo lugar
      const zones = w >= 1024 ? [0.44, 0.8, 0.14, 0.62, 0.93, 0.3] : [0.72, 0.25, 0.88, 0.5]
      const x = w * zones[side++ % zones.length] + rnd(-0.05, 0.05) * w
      const y = w >= 1024 ? rnd(0.16, 0.36) * h : rnd(0.13, 0.3) * h
      rockets.push({ x0: x + rnd(-40, 40), x, y, t0: clock, dur: rnd(0.75, 1), big })
    }
    const explode = (r: Rocket) => {
      const base = w >= 1024 ? 1 : 0.68
      const n = r.big ? 110 : 70
      const R = (r.big ? rnd(150, 190) : rnd(95, 125)) * base
      const k = 1.9
      bursts.push({
        x: r.x,
        y: r.y,
        t0: clock,
        k,
        r: R,
        g: 26 * base,
        c: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        sparks: Array.from({ length: n }, (_, i) => {
          const a = (i / n) * Math.PI * 2 + rnd(-0.05, 0.05)
          const v = R * k * (i % 3 === 0 ? rnd(0.35, 0.7) : rnd(0.82, 1.05))
          return { vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: rnd(1.5, 2.3), tw: Math.random() * 6.28 }
        }),
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'
      ctx.lineCap = 'round'

      rockets = rockets.filter((r) => {
        const p = (clock - r.t0) / r.dur
        if (p >= 1) {
          explode(r)
          return false
        }
        const e = 1 - (1 - p) * (1 - p)
        const y = h * 0.95 + (r.y - h * 0.95) * e
        const x = r.x0 + (r.x - r.x0) * e
        const tail = 46 * (1 - p) + 8
        const g = ctx.createLinearGradient(x, y, x, y + tail)
        g.addColorStop(0, 'rgba(255,236,185,.95)')
        g.addColorStop(1, 'rgba(255,190,90,0)')
        ctx.strokeStyle = g
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(x, y + tail)
        ctx.stroke()
        return true
      })

      bursts = bursts.filter((b) => {
        const t = clock - b.t0
        if (t > 2.4) return false
        // destello del centro
        if (t < 0.45) {
          const f = 1 - t / 0.45
          const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 0.75)
          g.addColorStop(0, `rgba(255,244,214,${0.6 * f})`)
          g.addColorStop(0.3, `rgba(${b.c},${0.24 * f})`)
          g.addColorStop(1, `rgba(${b.c},0)`)
          ctx.fillStyle = g
          ctx.fillRect(b.x - b.r, b.y - b.r, b.r * 2, b.r * 2)
        }
        const at = (sp: Spark, q: number) => {
          const d = (1 - Math.exp(-b.k * q)) / b.k
          return [b.x + sp.vx * d, b.y + sp.vy * d + b.g * q * q] as const
        }
        const fade = Math.min(1, Math.max(0, (2.3 - t) / 1.2))
        // estelas: un solo trazo por nivel de brillo, así el costo es mínimo
        const step = 0.045 + t * 0.028
        for (let s = 0; s < TRAIL; s++) {
          const q1 = t - s * step
          const q2 = Math.max(0, t - (s + 1) * step)
          if (q1 <= 0) break
          ctx.beginPath()
          for (const sp of b.sparks) {
            if (t > sp.life) continue
            const [x1, y1] = at(sp, q1)
            const [x2, y2] = at(sp, q2)
            ctx.moveTo(x1, y1)
            ctx.lineTo(x2, y2)
          }
          ctx.strokeStyle = `rgba(${b.c},${fade * 0.8 * (1 - s / TRAIL)})`
          ctx.lineWidth = s === 0 ? 1.7 : 1.2
          ctx.stroke()
        }
        // puntas brillantes que titilan al apagarse
        ctx.fillStyle = `rgba(255,248,225,${Math.min(1, fade * 1.1)})`
        ctx.beginPath()
        for (const sp of b.sparks) {
          if (t > sp.life) continue
          if (t > 1 && Math.sin(clock * 26 + sp.tw) < 0) continue
          const [x, y] = at(sp, t)
          ctx.moveTo(x + 1.5, y)
          ctx.arc(x, y, 1.5, 0, 6.283)
        }
        ctx.fill()
        return true
      })
      ctx.globalCompositeOperation = 'source-over'
    }

    let raf = 0
    let last = 0
    let ready = false
    let visible = true
    const loop = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0
      last = now
      clock += dt
      if (clock >= nextAt) {
        launch(Math.random() < 0.6)
        if (Math.random() < 0.4) window.setTimeout(() => raf && launch(false), 260)
        nextAt = clock + rnd(1, 1.7)
      }
      draw()
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
      last = 0
    }
    const sync = () => {
      if (ready && visible && !document.hidden) {
        if (!raf) raf = requestAnimationFrame(loop)
      } else stop()
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      sync()
    })
    io.observe(canvas)
    document.addEventListener('visibilitychange', sync)
    const cancel = afterLoad(() => {
      ready = true
      sync()
    }, 700)

    return () => {
      cancel()
      stop()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  if (!NEWYEAR_THEME) return null
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] size-full" />
}

/* ── Avión con pancarta que ondea ──────────────────────────────────────── */
const FLIGHT_MS = 11000
const FLIGHT_EVERY_MS = 32000

/** Tela dorada con el texto, dibujada una sola vez; luego se parte en tiras para que ondee. */
function makeBanner(bw: number, bh: number, font: string) {
  const S = 2
  const c = document.createElement('canvas')
  c.width = bw * S
  c.height = bh * S
  const x = c.getContext('2d')
  if (!x) return null
  x.scale(S, S)
  const g = x.createLinearGradient(0, 0, 0, bh)
  g.addColorStop(0, '#F6E3A4')
  g.addColorStop(0.5, '#E3BE5A')
  g.addColorStop(1, '#C99A35')
  const notch = bh * 0.36
  x.beginPath()
  x.moveTo(0, 0)
  x.lineTo(bw, 0)
  x.lineTo(bw, bh)
  x.lineTo(0, bh)
  x.lineTo(notch, bh / 2)
  x.closePath()
  x.fillStyle = g
  x.fill()
  x.save()
  x.clip()
  x.strokeStyle = '#1A3A3A'
  x.lineWidth = Math.max(1, bh * 0.03)
  for (const y of [bh * 0.1, bh * 0.9]) {
    x.beginPath()
    x.moveTo(0, y)
    x.lineTo(bw, y)
    x.stroke()
  }
  x.restore()
  x.fillStyle = '#122A2A'
  x.textAlign = 'center'
  x.textBaseline = 'middle'
  x.font = `700 ${Math.round(bh * 0.68)}px ${font}`
  const cx = (bw + notch) / 2
  x.fillText('2027', cx, bh * 0.52)
  const half = x.measureText('2027').width / 2 + bh * 0.42
  for (const sx of [cx - half, cx + half]) {
    x.beginPath()
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5
      const r = bh * (i % 2 ? 0.075 : 0.18)
      x.lineTo(sx + Math.cos(a) * r, bh / 2 + Math.sin(a) * r)
    }
    x.fill()
  }
  return c
}

/** Avión con la bandera de Honduras. En Año Nuevo remolca la pancarta 2027; con el sitio normal vuela solo. */
export function NewYearFlight() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!HONDURAS_PLANE || calm()) return
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let raf = 0
    let timer = 0
    let visible = true
    let banner: HTMLCanvasElement | null = null
    const plane = new Image()

    const fly = () => {
      if (!visible || document.hidden) {
        timer = window.setTimeout(fly, 1500)
        return
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)

      const wide = w >= 1024
      const pw = wide ? 330 : 190
      const ph = (pw * plane.naturalHeight) / plane.naturalWidth
      const bh = wide ? 66 : 38
      const bw = bh * 4.3
      const rope = pw * 0.16
      const font = getComputedStyle(document.querySelector('h1') ?? document.body).fontFamily
      banner = NEWYEAR_THEME ? makeBanner(bw, bh, font) : null
      // la tela se arma en un lienzo aparte, en columnas de píxeles exactos, para que no se noten uniones
      const cloth = document.createElement('canvas')
      const COL = 2
      const Q = dpr * 2 // doble resolución: bordes suaves
      const N = Math.round((bw * Q) / COL)
      cloth.width = N * COL
      cloth.height = Math.round(bh * 2.2 * Q)
      const cc = cloth.getContext('2d')
      if (!cc) return

      const full = pw + rope + bw + 30
      const span = banner ? full : pw + 30
      // sin pancarta el recorrido es más corto: se ajusta el tiempo para volar a la misma velocidad
      const flight = (FLIGHT_MS * (w + span)) / (w + full)
      const xStart = 0
      const xEnd = w + span
      const yA = wide ? h * 0.6 : 330
      const yB = wide ? h * 0.13 : 330 - w * 0.3
      // ruta suave: sube poco a poco hacia la derecha (x = nariz del avión)
      const yAt = (x: number) => {
        const p = Math.min(1.2, Math.max(-0.4, x / w))
        return yA + (yB - yA) * (p * 0.75 + 0.25 * p * p)
      }
      const t0 = performance.now()

      const frame = (now: number) => {
        const p = (now - t0) / flight
        ctx.setTransform(1, 0, 0, 1, 0, 0)
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        if (p >= 1) {
          raf = 0
          timer = window.setTimeout(fly, FLIGHT_EVERY_MS - flight)
          return
        }
        const time = (now - t0) / 1000
        const nose = xStart + (xEnd - xStart) * p
        const cx = nose - pw / 2
        const cy = yAt(cx) + Math.sin(time * 1.5) * 3
        const ang = Math.atan2(yAt(cx + 4) - yAt(cx - 4), 8)
        ctx.setTransform(dpr, 0, 0, dpr, cx * dpr, cy * dpr)
        ctx.rotate(ang * 0.85)

        if (banner) {
          // pancarta: tiras verticales con una onda que viaja hacia atrás y crece en la punta
          const tail = -pw * 0.455
          const tailY = ph * 0.115
          const x1 = tail - rope
          const wave = (s: number) =>
            (0.16 + 0.84 * s) * bh * (0.2 * Math.sin(s * 8.5 - time * 7.5) + 0.07 * Math.sin(s * 17 - time * 11)) +
            s * s * bh * 0.12
          const y0 = tailY + wave(0)

          ctx.strokeStyle = 'rgba(248,246,241,.8)'
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(tail, tailY)
          ctx.lineTo(x1, y0 - bh / 2)
          ctx.moveTo(tail, tailY)
          ctx.lineTo(x1, y0 + bh / 2)
          ctx.stroke()

          const src = banner
          const ssw = src.width / N
          const mid = cloth.height / 2
          cc.globalCompositeOperation = 'source-over'
          cc.clearRect(0, 0, cloth.width, cloth.height)
          for (let i = 0; i < N; i++) {
            const y = wave((i + 0.5) / N) * Q
            cc.drawImage(src, src.width - (i + 1) * ssw, 0, ssw, src.height, cloth.width - (i + 1) * COL, mid + y - (bh * Q) / 2, COL, bh * Q)
          }
          // luz y sombra de los pliegues, solo sobre la tela
          cc.globalCompositeOperation = 'source-atop'
          for (let i = 0; i < N; i++) {
            const q = (i + 0.5) / N
            const slope = (wave(q + 0.01) - wave(q - 0.01)) / (0.02 * bw)
            const lit = Math.max(-0.42, Math.min(0.42, slope * 0.95))
            cc.fillStyle = lit > 0 ? `rgba(18,30,20,${lit})` : `rgba(255,255,255,${-lit})`
            cc.fillRect(cloth.width - (i + 1) * COL, 0, COL, cloth.height)
          }
          ctx.drawImage(cloth, x1 - bw, tailY - cloth.height / Q / 2, bw, cloth.height / Q)
          ctx.strokeStyle = '#F8F6F1'
          ctx.lineWidth = 2
          ctx.beginPath()
          ctx.moveTo(x1, y0 - bh / 2 - 2)
          ctx.lineTo(x1, y0 + bh / 2 + 2)
          ctx.stroke()
        }

        ctx.drawImage(plane, -pw / 2, -ph / 2, pw, ph)
        raf = requestAnimationFrame(frame)
      }
      raf = requestAnimationFrame(frame)
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
    })
    io.observe(canvas)
    const cancel = afterLoad(() => {
      plane.onload = fly
      plane.src = `${IMG}/avion-honduras.webp`
    }, 1500)

    return () => {
      cancel()
      plane.onload = null
      window.clearTimeout(timer)
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [])

  if (!HONDURAS_PLANE) return null
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 size-full" />
}

/* ── Adornos ───────────────────────────────────────────────────────────── */
/* eslint-disable @next/next/no-img-element */

/** Globos y regalos a los lados de la foto (solo pantallas grandes, donde se ve la foto). */
export function NewYearPhotoDecor() {
  if (!NEWYEAR_THEME) return null
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[3]">
      <img
        src={`${IMG}/globos-regalos.webp`}
        alt=""
        width={420}
        height={462}
        loading="lazy"
        decoding="async"
        className="absolute -bottom-14 -left-12 w-[36%] max-w-none"
      />
      <img
        src={`${IMG}/reloj-regalos-680.webp`}
        srcSet={RELOJ_SET}
        sizes="(min-width: 1280px) 360px, 30vw"
        alt=""
        width={680}
        height={388}
        loading="lazy"
        decoding="async"
        className="absolute -bottom-14 -right-6 w-[61%] max-w-none"
      />
    </div>
  )
}

/** Reloj con regalos para celular y tableta, apoyado sobre la línea de las estadísticas. */
export function NewYearMobileDecor() {
  if (!NEWYEAR_THEME) return null
  return (
    <img
      src={`${IMG}/reloj-regalos-480.webp`}
      srcSet={RELOJ_SET}
      sizes="256px"
      alt=""
      aria-hidden="true"
      width={680}
      height={388}
      fetchPriority="high"
      decoding="async"
      className="pointer-events-none relative z-[2] mx-auto -mb-12 mt-5 h-auto w-64 lg:hidden"
    />
  )
}

const HANGING = [
  { src: 'esfera-dorada', w: 46, right: '9.5%', len: 44, d: '0s', mobile: true },
  { src: 'estrella', w: 50, right: '5.6%', len: 128, d: '-1.6s', mobile: false },
  { src: 'esfera-verde', small: true, w: 62, right: '1.6%', len: 62, d: '-2.7s', mobile: true },
]

/** Esferas y estrella que cuelgan de la guirnalda y se mecen suave. */
export function NewYearHanging() {
  if (!NEWYEAR_THEME) return null
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-16 z-[4] md:top-20">
      {HANGING.map((o) => (
        <div
          key={o.src}
          className={`ny-sway absolute top-0 origin-top flex-col items-center ${o.mobile ? 'flex max-md:scale-[0.62]' : 'hidden md:flex'}`}
          style={{ right: o.right, animationDelay: o.d }}
        >
          <span className="w-px bg-gradient-to-b from-[#C9A84C]/60 to-[#F3DC93]" style={{ height: o.len }} />
          <img
            src={o.small ? `${IMG}/${o.src}-112.webp` : `${IMG}/${o.src}.webp`}
            srcSet={o.small ? `${IMG}/${o.src}-112.webp 112w, ${IMG}/${o.src}-130.webp 130w` : undefined}
            sizes={o.small ? `${o.w}px` : undefined}
            alt=""
            width={130}
            height={151}
            loading="lazy"
            decoding="async"
            className="h-auto max-w-none drop-shadow-[0_8px_10px_rgba(0,0,0,0.35)]"
            style={{ width: o.w }}
          />
        </div>
      ))}
      <style>{`
        @keyframes ny-sway{0%,100%{rotate:-2.6deg}50%{rotate:2.6deg}}
        .ny-sway{animation:ny-sway 5s ease-in-out infinite}
        @media (prefers-reduced-motion: reduce){.ny-sway{animation:none}}
      `}</style>
    </div>
  )
}

/**
 * Gorro de fiesta sobre el botón redondo de WhatsApp (56 px). La base de la imagen es un arco con el mismo
 * radio del botón (28 px) y el giro se hace desde el centro del círculo: por eso calza exacto.
 */
export function PartyHat() {
  if (!NEWYEAR_THEME) return null
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 rotate-[14deg]">
      <img
        src={`${IMG}/gorro-whatsapp-88.webp`}
        srcSet={`${IMG}/gorro-whatsapp-88.webp 2x, ${IMG}/gorro-whatsapp-132.webp 3x`}
        alt=""
        width={132}
        height={189}
        className="absolute left-1/2 h-auto w-[44px] max-w-none -translate-x-1/2"
        style={{ top: '-51.7px' }}
      />
    </span>
  )
}
