'use client'
import { useEffect, useRef } from 'react'
import { CHRISTMAS_THEME } from '@/lib/season'
import { playSleighBells } from '@/lib/bells'
import { SantaSleigh, TEAM_PARTS, TEAM_SCALE } from './christmas'

const FLIGHT_PATH = 'M -40 470 C 260 500 420 150 760 190 C 990 216 1100 100 1270 20'
const FLIGHT_DELAY_MS = 600
const FLIGHT_DURATION_MS = 5200

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

/** Evento para repetir el vuelo desde el botón de campana (con sonido). */
export const XMAS_FLIGHT_EVENT = 'xmas-flight'

/**
 * Trineo con renos que cruza el hero. Cada pieza va en su propio punto de la ruta,
 * así el tiro se curva con el camino; los renos saltan y el trineo se mece.
 * Se ejecuta una vez al cargar (sin sonido) y otra vez cada vez que el visitante toca la campana (con sonido).
 */
export function SleighFlight() {
  const pathRef = useRef<SVGPathElement>(null)
  const trailRef = useRef<SVGPathElement>(null)
  const teamRef = useRef<SVGGElement>(null)

  useEffect(() => {
    if (!CHRISTMAS_THEME) return
    const path = pathRef.current
    const trail = trailRef.current
    const team = teamRef.current
    if (!path || !trail || !team) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const S = TEAM_SCALE
    const total = path.getTotalLength()
    trail.style.strokeDasharray = `${total}`
    trail.style.strokeDashoffset = `${total}`

    const parts = TEAM_PARTS.map((def) => ({
      ...def,
      el: team.querySelector<SVGGElement>(`[data-part="${def.id}"]`),
    }))
    const reins = Array.from(team.querySelectorAll<SVGLineElement>('[data-rein]'))
    const p0 = path.getPointAtLength(0)
    const p0b = path.getPointAtLength(2)
    const pEnd = path.getPointAtLength(total)
    const pEndb = path.getPointAtLength(total - 2)
    const dirStart = Math.atan2(p0b.y - p0.y, p0b.x - p0.x)
    const dirEnd = Math.atan2(pEnd.y - pEndb.y, pEnd.x - pEndb.x)
    const trailLen = TEAM_PARTS[TEAM_PARTS.length - 1].off * S
    const START = -90
    const END = total + trailLen + 90

    // Punto y dirección de la ruta a la distancia s (se prolonga en línea recta antes y después)
    const at = (s: number) => {
      if (s < 0) return { x: p0.x + Math.cos(dirStart) * s, y: p0.y + Math.sin(dirStart) * s, a: dirStart }
      if (s > total)
        return { x: pEnd.x + Math.cos(dirEnd) * (s - total), y: pEnd.y + Math.sin(dirEnd) * (s - total), a: dirEnd }
      const q = path.getPointAtLength(s)
      const q2 = path.getPointAtLength(Math.min(s + 2, total))
      return { x: q.x, y: q.y, a: Math.atan2(q2.y - q.y, q2.x - q.x) }
    }

    const placeTeam = (p: number, now: number) => {
      const head = START + p * (END - START)
      const world: { x: number; y: number; a: number }[] = []
      parts.forEach((part, i) => {
        if (!part.el) return
        const pt = at(head - part.off * S)
        const isSleigh = part.id === 'sleigh'
        const hop = isSleigh ? Math.sin(now * 0.004) * 1.2 : -Math.abs(Math.sin(now * 0.0042 + i * 0.9)) * 7
        const rock = isSleigh ? Math.sin(now * 0.0035) * 2.2 : Math.sin(now * 0.0042 + i * 0.9 + 1.2) * 5
        const deg = (pt.a * 180) / Math.PI + rock
        part.el.setAttribute('transform', `translate(${pt.x} ${pt.y}) rotate(${deg}) translate(0 ${hop}) scale(${S})`)
        world[i] = pt
      })
      const anchor = (w: { x: number; y: number; a: number }, lx: number) => ({
        x: w.x + Math.cos(w.a) * lx * S,
        y: w.y + Math.sin(w.a) * lx * S,
      })
      const pairs: [number, number, number][] = [
        [1, 20, -20],
        [2, 20, -20],
        [3, 62, -20],
      ]
      pairs.forEach(([from, fx, tx], n) => {
        const A = world[from]
        const B = world[from - 1]
        const rein = reins[n]
        if (!A || !B || !rein) return
        const a = anchor(A, fx)
        const b = anchor(B, tx)
        rein.setAttribute('x1', String(a.x))
        rein.setAttribute('y1', String(a.y - 2))
        rein.setAttribute('x2', String(b.x))
        rein.setAttribute('y2', String(b.y - 2))
      })
      const headDist = Math.max(0, Math.min(total, head))
      trail.style.strokeDashoffset = `${total * (1 - headDist / total)}`
    }

    let raf = 0
    let timer = 0
    let stopSound: (() => void) | null = null

    const cancel = () => {
      window.clearTimeout(timer)
      cancelAnimationFrame(raf)
      stopSound?.()
      stopSound = null
    }

    const run = (withSound: boolean, delay: number) => {
      cancel()
      team.style.transition = 'none'
      team.style.opacity = '0'
      trail.style.transition = 'none'
      trail.style.opacity = '1'
      placeTeam(0, 0)
      timer = window.setTimeout(() => {
        team.style.opacity = '1'
        if (withSound) stopSound = playSleighBells(FLIGHT_DURATION_MS)
        let startTime: number | null = null
        const tick = (now: number) => {
          if (startTime === null) startTime = now
          const t = Math.min((now - startTime) / FLIGHT_DURATION_MS, 1)
          placeTeam(t * 0.75 + easeInOutCubic(t) * 0.25, now)
          if (t < 1) {
            raf = requestAnimationFrame(tick)
          } else {
            team.style.transition = 'opacity 0.5s ease'
            team.style.opacity = '0'
            trail.style.transition = 'opacity 1.4s ease'
            trail.style.opacity = '0'
          }
        }
        raf = requestAnimationFrame(tick)
      }, delay)
    }

    const onReplay = () => run(true, 0)
    window.addEventListener(XMAS_FLIGHT_EVENT, onReplay)
    run(false, FLIGHT_DELAY_MS)

    return () => {
      window.removeEventListener(XMAS_FLIGHT_EVENT, onReplay)
      cancel()
    }
  }, [])

  if (!CHRISTMAS_THEME) return null
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="xmas-flight-trail" gradientUnits="userSpaceOnUse" x1="0" y1="470" x2="1270" y2="20">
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
        stroke="url(#xmas-flight-trail)"
        strokeWidth="1.6"
        strokeLinecap="round"
        style={{ strokeDasharray: 4000, strokeDashoffset: 4000 }}
      />
      <g ref={teamRef} style={{ opacity: 0 }}>
        <SantaSleigh />
      </g>
    </svg>
  )
}
