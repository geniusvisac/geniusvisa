'use client'
import { useEffect, useRef } from 'react'
import { MusicButton } from '@/components/newyear'
import { KINGS_MUSIC, KINGS_THEME } from '@/lib/season'

const IMG = '/images/reyes'
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Corre `loop` solo cuando el elemento se ve y la pestaña está activa, y nunca antes de que cargue la página. */
function runWhenVisible(el: Element, loop: (dt: number) => void, delay: number) {
  let raf = 0
  let last = 0
  let timer = 0
  let ready = false
  let visible = true
  const tick = (now: number) => {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0
    last = now
    loop(dt)
    raf = requestAnimationFrame(tick)
  }
  const sync = () => {
    if (ready && visible && !document.hidden) {
      if (!raf) raf = requestAnimationFrame(tick)
    } else {
      cancelAnimationFrame(raf)
      raf = 0
      last = 0
    }
  }
  const go = () => {
    timer = window.setTimeout(() => {
      ready = true
      sync()
    }, delay)
  }
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    sync()
  })
  io.observe(el)
  document.addEventListener('visibilitychange', sync)
  if (document.readyState === 'complete') go()
  else window.addEventListener('load', go, { once: true })
  return () => {
    ready = false
    sync()
    window.clearTimeout(timer)
    window.removeEventListener('load', go)
    document.removeEventListener('visibilitychange', sync)
    io.disconnect()
  }
}

/** Saludo de Día de Reyes con el lema de la temporada. */
export function KingsGreeting({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  if (!KINGS_THEME) return null
  const es = lang === 'es'
  const words = es ? ['Tradición', 'Magia', 'Celebración'] : ['Tradition', 'Magic', 'Celebration']
  return (
    <div className="mt-6">
      <div className={`inline-flex max-w-full items-center rounded-2xl border border-[#E3BE5A]/45 bg-[#0D2222]/80 py-3 ${KINGS_MUSIC ? 'gap-2.5 px-3 md:gap-4 md:px-5' : 'gap-4 px-5'} shadow-[0_10px_34px_rgba(0,0,0,0.35)]`}>
        <img src={`${IMG}/corona.webp`} alt="" width={126} height={118} className={`h-auto shrink-0 ${KINGS_MUSIC ? 'w-9 md:w-11' : 'w-11'}`} />
        <div>
          <p className={`font-heading font-bold leading-none md:text-3xl ${es ? (KINGS_MUSIC ? 'text-[1.35rem]' : 'text-2xl') : KINGS_MUSIC ? 'text-lg' : 'text-xl'}`}>
            <span className="bg-[linear-gradient(180deg,#FFF1BF_0%,#E9C765_45%,#C99A35_100%)] bg-clip-text italic text-transparent">
              {es ? 'Feliz Día de Reyes' : 'Happy Three Kings Day'}
            </span>
          </p>
          <p className="mt-2 flex flex-wrap items-center gap-x-1.5 text-[11px] sm:gap-x-2 sm:text-xs leading-none tracking-wide text-[#F8F6F1]/85 md:text-sm">
            {words.map((w, i) => (
              <span key={w} className="inline-flex items-center gap-1.5 sm:gap-2">
                {i > 0 && <span aria-hidden="true" className="text-[#E3BE5A]">✦</span>}
                {w}
              </span>
            ))}
          </p>
        </div>
        {KINGS_MUSIC && <MusicButton es={es} />}
      </div>
    </div>
  )
}

/** Cielo del desierto: estrellas que titilan, alguna estrella fugaz y la gran estrella de Belén. */
export function KingsSky() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!KINGS_THEME) return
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
    const big = window.matchMedia('(min-width: 1024px)').matches
    const stars = Array.from({ length: big ? 90 : 46 }, (_, i) => ({
      x: Math.random(),
      // los destellos grandes van arriba, lejos de los textos
      y: i % 7 === 0 ? 0.015 + Math.random() * 0.15 : Math.random() ** 1.35 * 0.8,
      r: i % 7 === 0 ? 3.2 + Math.random() * 2.6 : 0.7 + Math.random() * 1.1,
      p: Math.random() * 6.28,
      s: 0.7 + Math.random() * 1.7,
      c: Math.random() < 0.35 ? '255,224,150' : '240,250,246',
    }))
    let t = 0
    let shot = -1
    let nextShot = 2.5
    let from = { x: 0.3, y: 0.1 }
    const draw = (dt: number) => {
      t += dt
      ctx.clearRect(0, 0, w, h)
      for (const s of stars) {
        const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.s + s.p))
        const x = s.x * w
        const y = s.y * h
        ctx.fillStyle = `rgba(${s.c},${a})`
        ctx.beginPath()
        if (s.r > 3) {
          // destello de cuatro puntas
          const r = s.r * (0.75 + a * 0.6)
          const k = r * 0.14
          ctx.moveTo(x, y - r)
          ctx.quadraticCurveTo(x + k, y - k, x + r, y)
          ctx.quadraticCurveTo(x + k, y + k, x, y + r)
          ctx.quadraticCurveTo(x - k, y + k, x - r, y)
          ctx.quadraticCurveTo(x - k, y - k, x, y - r)
        } else ctx.arc(x, y, s.r, 0, 6.283)
        ctx.fill()
      }
      if (shot < 0 && t > nextShot) {
        shot = 0
        from = { x: 0.05 + Math.random() * 0.5, y: 0.12 + Math.random() * 0.12 }
      }
      if (shot >= 0) {
        shot += dt / 1.1
        const e = Math.min(1, shot)
        const x = from.x * w + e * 330
        const y = from.y * h + e * 95
        const l = 120 * Math.sin(Math.PI * e)
        const g = ctx.createLinearGradient(x, y, x - l, y - l * 0.29)
        g.addColorStop(0, `rgba(255,240,200,${0.9 * (1 - e * e)})`)
        g.addColorStop(1, 'rgba(255,220,140,0)')
        ctx.strokeStyle = g
        ctx.lineWidth = 2
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(x - l, y - l * 0.29)
        ctx.stroke()
        if (shot >= 1) {
          shot = -1
          nextShot = t + 6 + Math.random() * 6
        }
      }
    }
    const ro = new ResizeObserver(() => {
      resize()
      draw(0)
    })
    ro.observe(canvas)
    draw(0)
    const stop = calm() ? () => {} : runWhenVisible(canvas, draw, 600)
    return () => {
      stop()
      ro.disconnect()
    }
  }, [])

  if (!KINGS_THEME) return null
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,18,26,0.72)_0%,rgba(8,42,48,0.35)_45%,rgba(20,90,88,0.25)_75%,rgba(226,150,60,0.28)_100%)]"
      />
      <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
    </>
  )
}

/** Estrella de Belén, con destello suave. En computadora queda sobre el pesebre. */
export function KingsStar() {
  if (!KINGS_THEME) return null
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-7 top-9 z-[4] size-36 lg:right-[max(3rem,calc(50%-37rem))] lg:top-12 lg:size-72"
    >
      <svg viewBox="-100 -100 200 200" className="size-full overflow-visible">
        <defs>
          <radialGradient id="ks-halo">
            <stop offset="0" stopColor="#FFF3C4" stopOpacity="0.95" />
            <stop offset="0.22" stopColor="#FFC94D" stopOpacity="0.55" />
            <stop offset="0.55" stopColor="#F2A32E" stopOpacity="0.16" />
            <stop offset="1" stopColor="#F2A32E" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="ks-ray" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="98">
            <stop offset="0" stopColor="#FFFDF0" />
            <stop offset="0.3" stopColor="#FFE388" />
            <stop offset="1" stopColor="#F5B03C" stopOpacity="0.1" />
          </radialGradient>
        </defs>
        <circle className="ks-pulse" r="72" fill="url(#ks-halo)" />
        <g className="ks-turn" fill="#FFD977">
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} d={`M-0.9 0 L0 ${i % 2 ? -46 : -62} L0.9 0Z`} transform={`rotate(${i * 22.5 + 11})`} opacity={i % 2 ? 0.3 : 0.45} />
          ))}
        </g>
        <g fill="url(#ks-ray)">
          <path d="M0 0 L-3.6 -9 L0 -40 L3.6 -9Z M0 0 L9 -3.6 L40 0 L9 3.6Z M0 0 L3.6 9 L0 40 L-3.6 9Z M0 0 L-9 3.6 L-40 0 L-9 -3.6Z" transform="rotate(45)" />
          <path d="M0 -92 Q1.6 -7 11 -5 Q62 -1.2 72 0 Q62 1.2 11 5 Q1.6 9 0 98 Q-1.6 9 -11 5 Q-62 1.2 -72 0 Q-62 -1.2 -11 -5 Q-1.6 -7 0 -92Z" />
        </g>
        <circle r="7" fill="#FFFEF4" />
      </svg>
      <style>{`
        @keyframes ks-pulse{0%,100%{transform:scale(.92);opacity:.8}50%{transform:scale(1.14);opacity:1}}
        @keyframes ks-turn{to{transform:rotate(360deg)}}
        .ks-pulse{animation:ks-pulse 3.6s ease-in-out infinite}
        .ks-turn{animation:ks-turn 80s linear infinite}
        @media (prefers-reduced-motion: reduce){.ks-pulse,.ks-turn{animation:none}}
      `}</style>
    </div>
  )
}

/** Cresta de la duna delantera: fracción de altura (0 = arriba) en la posición u (0 a 1). La usan el dibujo y los camellos. */
const crest = (u: number) => 0.16 + 0.075 * Math.sin(u * 5.2 + 0.5) + 0.03 * Math.sin(u * 12.5 + 2)
const back = (u: number) => 0.09 + 0.085 * Math.sin(u * 4.1 + 3.6) + 0.02 * Math.sin(u * 11 + 1)
const outline = (f: (u: number) => number) =>
  Array.from({ length: 61 }, (_, i) => `${i ? 'L' : 'M'}${((i / 60) * 1000).toFixed(1)} ${(f(i / 60) * 100).toFixed(2)}`).join(' ')
const CREST = outline(crest)
const BACK = outline(back)

/** Dunas al pie de la portada y los tres reyes: llegan en sus camellos, se bajan y se postran ante el Niño. */
export function KingsDesert({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const dunes = useRef<HTMLDivElement>(null)
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!KINGS_THEME || calm()) return
    const canvas = ref.current
    const box = dunes.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !box || !ctx) return

    // camello: 24 pasos + 12 cuadros al echarse (6×6). Jinetes: montados y, debajo, la montura sola.
    // Adoración: por rey, 6 pasos a pie y 10 cuadros de rodillas hasta postrarse (8×6).
    const FRAMES = 24
    const camel = new Image()
    const riders = new Image()
    const kings = new Image()
    const all = [camel, riders, kings]
    let sheets: HTMLCanvasElement[] = []
    let loaded = 0
    const onLoad = () => {
      if (++loaded < all.length) return
      // un solo camello en tres tonos: blanco, canela y café
      sheets = ['#ffffff', '#ecb67c', '#b0764e'].map((tone) => {
        const c = document.createElement('canvas')
        c.width = camel.naturalWidth
        c.height = camel.naturalHeight
        const x = c.getContext('2d')
        if (x) {
          x.drawImage(camel, 0, 0)
          x.globalCompositeOperation = 'multiply'
          x.fillStyle = tone
          x.fillRect(0, 0, c.width, c.height)
          x.globalCompositeOperation = 'destination-in'
          x.drawImage(camel, 0, 0)
        }
        return c
      })
    }
    for (const img of all) img.onload = onLoad

    let w = 0
    let h = 0
    let dpr = 1
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    type Dust = { x: number; y: number; t: number; r: number; p: number }
    let dust: Dust[] = []
    let asked = false
    let clock = 0
    let rest = 0
    let left = -1 // lo que le falta al primer camello para llegar (px)
    let child = 0 // dónde está el Niño, medido en la página
    let base = 0 // suelo del pesebre
    let check = 0
    let since = [0, 0, 0] // segundos desde que se detuvo cada camello
    let adoring = 0

    const measure = () => {
      const at = canvas.getBoundingClientRect()
      child = w * 0.8
      base = h
      for (const el of document.querySelectorAll('[data-pesebre]')) {
        const r = el.getBoundingClientRect()
        if (!r.width) continue
        child = r.left - at.left + r.width * 0.505
        base = r.top - at.top + r.height * 0.97
      }
    }
    const ease = (t: number) => {
      const c = Math.min(1, Math.max(0, t))
      return c * c * (3 - 2 * c)
    }
    /** Destello de cuatro puntas. */
    const spark = (x: number, y: number, r: number, a: number) => {
      const k = r * 0.13
      ctx.fillStyle = `rgba(255,222,140,${Math.max(0, a)})`
      ctx.beginPath()
      ctx.moveTo(x, y - r)
      ctx.quadraticCurveTo(x + k, y - k, x + r, y)
      ctx.quadraticCurveTo(x + k, y + k, x, y + r)
      ctx.quadraticCurveTo(x - k, y + k, x - r, y)
      ctx.quadraticCurveTo(x - k, y - k, x, y - r)
      ctx.fill()
    }
    const shadow = (r: number) => {
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r)
      g.addColorStop(0, 'rgba(0,10,14,.5)')
      g.addColorStop(1, 'rgba(0,10,14,0)')
      ctx.save()
      ctx.scale(1, 0.12)
      ctx.fillStyle = g
      ctx.fillRect(-r, -r, r * 2, r * 2)
      ctx.restore()
    }

    const SIT = 1.7 // lo que tarda el camello en echarse
    const DOWN = 0.7 // lo que tarda el rey en bajarse
    const KNEEL = 2.4 // de pie a postrado
    const HOLD = 22 // tiempo en adoración
    const FADE = 1.6

    const loop = (dt: number) => {
      if (!asked) {
        asked = true
        camel.src = `${IMG}/camello-v2.webp`
        riders.src = `${IMG}/jinetes.webp`
        kings.src = `${IMG}/adoracion.webp`
      }
      if (!sheets.length) return
      if (rest > 0) {
        rest -= dt
        return
      }
      clock += dt
      if ((check -= dt) <= 0) {
        check = 0.5
        measure()
      }
      const wide = w >= 1024
      const narrow = w < 640
      const ch = wide ? 196 : 124
      const cw = (ch * 350) / 390
      const unit = (111.4 * ch) / 390 // una unidad del modelo, en px
      const stride = (143 * ch) / 390 // avance por ciclo de pasos: así las patas no patinan
      const cycle = 1.2
      const stopAt = child - unit * (narrow ? 3.7 : 5.3)
      const gap = cw * (narrow ? 0.7 : 0.98)
      if (left < 0) left = stopAt + cw * 0.35
      left -= (stride / cycle) * dt
      if (left < 0) left = 0
      const H = box.clientHeight
      const top = h - H
      // en celular caminan a la altura del pesebre, para no tapar las cifras de abajo
      const floor = (x: number) => (wide ? top + crest(x / w) * H : Math.min(top + crest(x / w) * H, base))

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.globalAlpha = 1
      ctx.clearRect(0, 0, w, h)
      const out = adoring > HOLD ? 1 - (adoring - HOLD) / FADE : 1
      if (out <= 0) {
        left = -1
        since = [0, 0, 0]
        adoring = 0
        dust = []
        rest = 6
        return
      }
      ctx.globalAlpha = out

      // resplandor sobre el Niño mientras lo adoran
      const glow = ease(adoring / 3)
      if (glow > 0) {
        const y = floor(child) - unit * 0.7
        const r = unit * (3.1 + 0.18 * Math.sin(clock * 1.7))
        const g = ctx.createRadialGradient(child, y, 0, child, y, r)
        g.addColorStop(0, `rgba(255,226,140,${0.5 * glow})`)
        g.addColorStop(0.4, `rgba(255,196,90,${0.2 * glow})`)
        g.addColorStop(1, 'rgba(255,180,70,0)')
        ctx.fillStyle = g
        ctx.fillRect(child - r, y - r, r * 2, r * 2)
      }

      // polvo de estrellas: tras la caravana y, al final, alrededor del pesebre
      if (Math.random() < dt * (left > 0 ? 16 : 9)) {
        const x = left > 0 ? stopAt - left + cw / 2 - Math.random() * (gap * 2 + cw) : child + (Math.random() - 0.5) * unit * 5
        dust.push({ x, y: floor(x) - Math.random() * ch * 1.05, t: 0, r: 1.6 + Math.random() * 3, p: Math.random() * 6 })
      }
      dust = dust.filter((d) => (d.t += dt) < 2)
      for (const d of dust) spark(d.x, d.y - d.t * 7, d.r * 1.8, Math.sin((Math.PI * d.t) / 2) * (0.6 + 0.4 * Math.sin(clock * 9 + d.p)))

      const fw = camel.naturalWidth / 6
      const fh = camel.naturalHeight / 6
      const rw = riders.naturalWidth / 3
      const rh = riders.naturalHeight / 2
      const dw = (ch * 380) / 390
      for (let i = 2; i >= 0; i--) {
        // los de atrás caminan un poco más: cada uno se detiene con su propio paso
        const far = left > 0 ? left + i * stride * 0.37 : Math.max(0, i * stride * 0.37 - since[0] * (stride / cycle))
        const cx = stopAt - i * gap - far
        if (far <= 0) since[i] += dt
        else if (i === 0) since[0] = 0
        if (cx < -cw || cx > w + cw) continue
        const slope = Math.atan2(floor(cx + 0.02 * w) - floor(cx - 0.02 * w), 0.04 * w)
        const ph = (((0.3 - far / stride) % 1) + 1) % 1
        const s = Math.min(1, since[i] / SIT)
        const f = far > 0 ? Math.floor(ph * FRAMES + 0.01) % FRAMES : FRAMES + Math.round(s * 11)
        ctx.save()
        ctx.translate(cx, floor(cx) + 5)
        ctx.rotate(slope * 0.8)
        shadow(cw * 0.42)
        ctx.drawImage(sheets[i], (f % 6) * fw, Math.floor(f / 6) * fh, fw, fh, -cw / 2, -ch * 0.985, dw, ch)
        // la montura baja y se inclina junto con el lomo
        const sway = far > 0 ? Math.sin(ph * Math.PI * 4) : 0
        const px = (118 / 390) * ch - cw / 2
        const py = -ch * 0.985 + ch * 0.965 - 1.5 * unit
        ctx.translate(px, py + ease(s) * unit)
        ctx.rotate(0.2 * Math.sin(Math.PI * s) + sway * 0.006)
        const off = ease((since[i] - SIT - 0.2) / (DOWN * 0.6))
        for (const row of [1, 0]) {
          const a = row ? (off > 0 ? 1 : 0) : 1 - off
          if (!a) continue
          ctx.globalAlpha = a * out
          ctx.drawImage(riders, i * rw, row * rh, rw, rh, -cw / 2 - px, -ch * 0.985 - py + sway * 0.35, dw, ch)
        }
        ctx.restore()
      }

      // los reyes a pie: bajan, caminan hasta el Niño y se postran con su ofrenda
      const size = unit * 2.24
      const kw = kings.naturalWidth / 8
      const kh = kings.naturalHeight / 6
      let done = 0
      for (let i = 0; i < 3; i++) {
        const t = since[i] - SIT - 0.2
        if (t <= 0) continue
        const from = stopAt - i * gap + (118 / 390) * ch - cw / 2 + unit * 0.1
        const to = child - unit * (1.75 + i * (narrow ? 1.5 : 1.75))
        const go = Math.max(0, t - DOWN)
        const pace = unit * 1.15
        const x = Math.min(to, from + go * pace)
        const kneel = go - (to - from) / pace
        if (kneel > KNEEL) done++
        const f = kneel <= 0 ? (go > 0 ? Math.floor(go * 6.5) % 6 : 0) : 6 + Math.min(9, Math.floor((kneel / KNEEL) * 10))
        const jump = ease(t / DOWN)
        const y = floor(x) + 5 + jump * (wide ? 4 + i * 3 : i * 2) - (1 - jump) * unit * 0.3
        ctx.save()
        ctx.globalAlpha = ease(t / (DOWN * 0.6)) * out
        ctx.translate(x, y)
        shadow(unit * 0.8)
        // respiración muy leve al estar postrados
        if (kneel > KNEEL) ctx.scale(1, 1 + 0.008 * Math.sin(clock * 1.6 + i))
        ctx.drawImage(kings, (f % 8) * kw, (i * 2 + Math.floor(f / 8)) * kh, kw, kh, -size * 0.393, -size * 0.94, size, size)
        ctx.restore()
      }
      if (done === 3 || adoring > 0) adoring += dt
    }
    const stop = runWhenVisible(canvas, loop, 1200)
    return () => {
      stop()
      ro.disconnect()
      for (const img of all) img.onload = null
    }
  }, [])

  if (!KINGS_THEME) return null
  // altura de la duna: en español las estadísticas van encima; en inglés queda más baja
  const size = lang === 'es' ? '[--dune:208px] md:[--dune:150px]' : '[--dune:214px] md:[--dune:150px] lg:[--dune:166px]'
  return (
    <div aria-hidden="true" className={`pointer-events-none contents ${size}`}>
      <div ref={dunes} className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[var(--dune)]">
        <div className="absolute inset-x-0 -top-24 h-40 bg-[radial-gradient(60%_100%_at_62%_100%,rgba(245,170,70,0.38),rgba(245,170,70,0)_70%)]" />
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
          <defs>
            <linearGradient id="kd-back" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#C98A3E" />
              <stop offset="0.35" stopColor="#6E5A3C" />
              <stop offset="1" stopColor="#1A3A3A" />
            </linearGradient>
            <linearGradient id="kd-front" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2C5A58" />
              <stop offset="0.4" stopColor="#143E42" />
              <stop offset="1" stopColor="#0B282D" />
            </linearGradient>
          </defs>
          <path d={`${BACK} L1000 100 L0 100Z`} fill="url(#kd-back)" />
          <path d={`${CREST} L1000 100 L0 100Z`} fill="url(#kd-front)" />
          <path d={CREST} fill="none" stroke="#F0B75A" strokeWidth="2" strokeOpacity="0.75" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <canvas ref={ref} className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[calc(var(--dune)+13.5rem)] w-full" />
    </div>
  )
}

/** Pesebre y ofrendas a los lados de la foto (solo pantallas grandes, donde se ve la foto). */
export function KingsPhotoDecor() {
  if (!KINGS_THEME) return null
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[3]">
      <img
        src={`${IMG}/ofrendas.webp`}
        alt=""
        width={400}
        height={359}
        loading="lazy"
        decoding="async"
        className="absolute -bottom-[6.25rem] -left-14 h-auto w-[35%] max-w-none"
      />
      <img
        src={`${IMG}/pesebre-720.webp`}
        alt=""
        data-pesebre=""
        width={720}
        height={379}
        loading="lazy"
        decoding="async"
        className="absolute -bottom-[6.75rem] -right-10 h-auto w-[70%] max-w-none"
      />
    </div>
  )
}

/** Pesebre para celular y tableta. */
export function KingsMobileDecor() {
  if (!KINGS_THEME) return null
  return (
    <img
      src={`${IMG}/pesebre-480.webp`}
      srcSet={`${IMG}/pesebre-480.webp 1x, ${IMG}/pesebre-720.webp 2x`}
      alt=""
      aria-hidden="true"
      data-pesebre=""
      width={480}
      height={253}
      loading="lazy"
      decoding="async"
      className="pointer-events-none relative mx-auto -mb-9 mt-5 h-auto w-72 max-w-full lg:hidden"
    />
  )
}

/** Corona de rey sobre el botón redondo de WhatsApp (la base sigue el arco del botón). */
export function KingsCrown() {
  if (!KINGS_THEME) return null
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 rotate-[12deg]">
      <img
        src={`${IMG}/corona.webp`}
        alt=""
        width={126}
        height={118}
        className="absolute left-1/2 h-auto w-[42px] max-w-none -translate-x-1/2"
        style={{ top: '-28.9px' }}
      />
    </span>
  )
}
