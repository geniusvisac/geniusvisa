'use client'
import { useEffect, useRef } from 'react'
import { KINGS_THEME } from '@/lib/season'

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
      <div className="inline-flex max-w-full items-center gap-4 rounded-2xl border border-[#E3BE5A]/45 bg-[#0D2222]/80 px-5 py-3 shadow-[0_10px_34px_rgba(0,0,0,0.35)]">
        <img src={`${IMG}/corona.webp`} alt="" width={126} height={118} className="h-auto w-11 shrink-0" />
        <div>
          <p className={`font-heading font-bold leading-none md:text-3xl ${es ? 'text-2xl' : 'text-xl'}`}>
            <span className="bg-[linear-gradient(180deg,#FFF1BF_0%,#E9C765_45%,#C99A35_100%)] bg-clip-text italic text-transparent">
              {es ? 'Feliz Día de Reyes' : 'Happy Three Kings Day'}
            </span>
          </p>
          <p className="mt-2 flex flex-wrap items-center gap-x-2 text-xs leading-none tracking-wide text-[#F8F6F1]/85 md:text-sm">
            {words.map((w, i) => (
              <span key={w} className="inline-flex items-center gap-2">
                {i > 0 && <span aria-hidden="true" className="text-[#E3BE5A]">✦</span>}
                {w}
              </span>
            ))}
          </p>
        </div>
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

/** Dunas al pie de la portada y los tres reyes, que las cruzan en sus camellos. */
export function KingsDesert({ lang = 'es' }: { lang?: 'es' | 'en' }) {
  const dunes = useRef<HTMLDivElement>(null)
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!KINGS_THEME || calm()) return
    const canvas = ref.current
    const box = dunes.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !box || !ctx) return

    // hojas de cuadros: 24 pasos del camello (6×4) y un jinete por rey
    const FRAMES = 24
    const COLS = 6
    const camel = new Image()
    const riders = new Image()
    let sheets: HTMLCanvasElement[] = []
    let loaded = 0
    const onLoad = () => {
      if (++loaded < 2) return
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
    camel.onload = onLoad
    riders.onload = onLoad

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
    let head = 0 // posición del primer camello
    let rest = 0

    const loop = (dt: number) => {
      if (!asked) {
        asked = true
        camel.src = `${IMG}/camello.webp`
        riders.src = `${IMG}/reyes.webp`
      }
      if (!sheets.length) return
      if (rest > 0) {
        rest -= dt
        return
      }
      clock += dt
      const wide = w >= 1024
      const ch = wide ? 196 : 124
      const cw = (ch * 350) / 390
      const gap = cw * 1.06
      const cycle = 1.2
      // avance por paso igual al de las patas sobre el suelo: así no patinan
      const speed = (143 * (ch / 390)) / cycle
      if (!head) head = cw * 0.55
      head += speed * dt
      const H = box.clientHeight
      const top = h - H

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      if (head - gap * 2 - cw > w) {
        head = 0
        dust = []
        rest = 9
        return
      }

      // polvo de estrellas que dejan al pasar
      if (Math.random() < dt * 16) {
        const x = head - Math.random() * (gap * 2 + cw)
        dust.push({ x, y: top + crest(x / w) * H - Math.random() * ch * 1.05, t: 0, r: 1.6 + Math.random() * 3, p: Math.random() * 6 })
      }
      dust = dust.filter((d) => (d.t += dt) < 2)
      for (const d of dust) {
        const a = Math.sin((Math.PI * d.t) / 2) * (0.6 + 0.4 * Math.sin(clock * 9 + d.p))
        const r = d.r * 1.8
        const k = r * 0.13
        const y = d.y - d.t * 7
        ctx.fillStyle = `rgba(255,222,140,${a})`
        ctx.beginPath()
        ctx.moveTo(d.x, y - r)
        ctx.quadraticCurveTo(d.x + k, y - k, d.x + r, y)
        ctx.quadraticCurveTo(d.x + k, y + k, d.x, y + r)
        ctx.quadraticCurveTo(d.x - k, y + k, d.x - r, y)
        ctx.quadraticCurveTo(d.x - k, y - k, d.x, y - r)
        ctx.fill()
      }

      const fw = camel.naturalWidth / COLS
      const fh = camel.naturalHeight / (FRAMES / COLS)
      const rw = riders.naturalWidth / 3
      for (let i = 2; i >= 0; i--) {
        const cx = head - cw / 2 - i * gap
        if (cx < -cw || cx > w + cw) continue
        const u = cx / w
        const ground = top + crest(u) * H
        const slope = Math.atan2((crest(u + 0.02) - crest(u - 0.02)) * H, 0.04 * w)
        const ph = (((clock / cycle + i * 0.37) % 1) + 1) % 1
        const f = Math.floor(ph * FRAMES) % FRAMES
        ctx.save()
        ctx.translate(cx, ground + 5)
        ctx.rotate(slope * 0.8)
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, cw * 0.42)
        g.addColorStop(0, 'rgba(0,10,14,.5)')
        g.addColorStop(1, 'rgba(0,10,14,0)')
        ctx.save()
        ctx.scale(1, 0.12)
        ctx.fillStyle = g
        ctx.fillRect(-cw, -cw, cw * 2, cw * 2)
        ctx.restore()
        ctx.drawImage(sheets[i], (f % COLS) * fw, Math.floor(f / COLS) * fh, fw, fh, -cw / 2, -ch * 0.985, cw, ch)
        // el jinete se mece apenas con el paso
        const sway = Math.sin(ph * Math.PI * 4)
        ctx.translate(0, -ch * 0.52)
        ctx.rotate(sway * 0.006)
        ctx.drawImage(riders, i * rw, 0, rw, riders.naturalHeight, -cw / 2, -ch * 0.465 + sway * 0.35, cw, ch)
        ctx.restore()
      }
    }
    const stop = runWhenVisible(canvas, loop, 1200)
    return () => {
      stop()
      ro.disconnect()
      camel.onload = null
      riders.onload = null
    }
  }, [])

  if (!KINGS_THEME) return null
  // altura de la duna: en español las estadísticas van encima; en inglés queda más baja
  const size = lang === 'es' ? '[--dune:208px] md:[--dune:150px]' : '[--dune:196px] md:[--dune:128px] lg:[--dune:142px]'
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
