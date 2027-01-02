import { KINGS_THEME, NEWYEAR_THEME } from '@/lib/season'

/**
 * Música de Navidad del sitio (pista completa de ~47 s, /audio/navidad.mp3).
 * Un solo reproductor para toda la página. Los navegadores bloquean el sonido automático hasta que el
 * visitante toca algo, así que se INTENTA al cargar y, si lo bloquean, queda el botón de campana.
 */
const SRC = KINGS_THEME ? '/audio/reyes.mp3' : NEWYEAR_THEME ? '/audio/ano-nuevo.mp3' : '/audio/navidad.mp3'
const VOLUME = 0.55
const SESSION_KEY = KINGS_THEME ? 'reyes-audio-tried' : NEWYEAR_THEME ? 'ny-audio-tried' : 'xmas-audio-tried'

type State = { playing: boolean; blocked: boolean }
let state: State = { playing: false, blocked: false }
const listeners = new Set<() => void>()
let audio: HTMLAudioElement | null = null
let fade = 0

const emit = (next: Partial<State>) => {
  state = { ...state, ...next }
  listeners.forEach((l) => l())
}

export const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => {
    listeners.delete(l)
  }
}
export const getState = () => state
export const getServerState = (): State => ({ playing: false, blocked: false })

function el() {
  if (audio) return audio
  const a = new Audio(SRC)
  a.preload = 'none'
  a.volume = 0
  a.addEventListener('ended', () => emit({ playing: false }))
  a.addEventListener('pause', () => emit({ playing: false }))
  a.addEventListener('playing', () => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1') // ya sonó en esta visita: no se vuelve a iniciar sola
    } catch {
      /* sin sessionStorage */
    }
    emit({ playing: true, blocked: false })
  })
  // baja el volumen en los últimos 2 segundos
  a.addEventListener('timeupdate', () => {
    const left = a.duration - a.currentTime
    if (Number.isFinite(left) && left < 2) a.volume = Math.max(0, (left / 2) * VOLUME)
  })
  audio = a
  return a
}

function fadeIn(a: HTMLAudioElement) {
  window.clearInterval(fade)
  a.volume = 0
  let v = 0
  fade = window.setInterval(() => {
    v += VOLUME / 20
    if (v >= VOLUME) {
      a.volume = VOLUME
      window.clearInterval(fade)
    } else a.volume = v
  }, 75)
}

/** Empieza desde el principio. Devuelve true si el navegador lo permitió. */
export async function play(): Promise<boolean> {
  const a = el()
  try {
    a.currentTime = 0
    fadeIn(a)
    await a.play()
    return true
  } catch {
    window.clearInterval(fade)
    emit({ playing: false, blocked: true })
    return false
  }
}

export function pause() {
  window.clearInterval(fade)
  audio?.pause()
}

/** Intento automático al abrir la página (una vez por visita; no si la persona pidió menos movimiento). */
export async function tryAutoplay() {
  try {
    if (sessionStorage.getItem(SESSION_KEY)) return
  } catch {
    /* sin sessionStorage: se intenta igual */
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  await play()
}
