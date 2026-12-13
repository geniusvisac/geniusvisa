/**
 * Cascabeles de trineo sintetizados con Web Audio (sin archivos de sonido).
 * Un cascabel real es una esfera metálica con una bolita adentro: al sacudirlo da muchos golpecitos
 * muy seguidos, brillantes (2–9 kHz) y de caída corta. Aquí cada golpe es un "tic" de ruido más
 * varios parciales metálicos inarmónicos, y las sacudidas siguen el ritmo del estribillo de Jingle Bells.
 * Solo se reproduce desde un clic del visitante: los navegadores bloquean el audio automático.
 */
let ctx: AudioContext | null = null

type AC = typeof AudioContext

/** Un golpe de cascabel: tic de ruido + parciales metálicos que se apagan rápido. */
function hit(c: BaseAudioContext, dest: AudioNode, noise: AudioBuffer, when: number, vol: number) {
  // tic de la bolita contra el metal
  const src = c.createBufferSource()
  src.buffer = noise
  const bp = c.createBiquadFilter()
  bp.type = 'bandpass'
  bp.frequency.value = 5200 + Math.random() * 2600
  bp.Q.value = 1.2
  const ng = c.createGain()
  ng.gain.setValueAtTime(vol * 0.9, when)
  ng.gain.exponentialRampToValueAtTime(0.0001, when + 0.028)
  src.connect(bp)
  bp.connect(ng)
  ng.connect(dest)
  src.start(when, Math.random() * (noise.duration - 0.05), 0.05)

  // resonancias del cascabel (cada uno de la sarta suena un poco distinto)
  const base = 2500 + Math.random() * 1100
  const modes: [number, number, number][] = [
    [1, 1, 0.3],
    [1.58 + Math.random() * 0.1, 0.85, 0.22],
    [2.31 + Math.random() * 0.15, 0.65, 0.16],
    [3.05 + Math.random() * 0.2, 0.45, 0.11],
  ]
  for (const [m, a, d] of modes) {
    const f = base * m
    if (f > 10500) continue
    const o = c.createOscillator()
    o.type = 'sine'
    o.frequency.value = f
    const g = c.createGain()
    const decay = d * (0.8 + Math.random() * 0.5)
    g.gain.setValueAtTime(0.0001, when)
    g.gain.linearRampToValueAtTime(vol * a * 0.16, when + 0.002)
    g.gain.exponentialRampToValueAtTime(0.0001, when + decay)
    o.connect(g)
    g.connect(dest)
    o.start(when)
    o.stop(when + decay + 0.03)
  }
}

/** Una sacudida: ráfaga de golpecitos muy seguidos que se van espaciando. */
function shake(c: BaseAudioContext, dest: AudioNode, noise: AudioBuffer, when: number, length: number, vol: number) {
  let t = 0
  let gap = 0.018
  while (t < length) {
    hit(c, dest, noise, when + t, vol * (0.55 + Math.random() * 0.45) * (1 - (t / length) * 0.35))
    t += gap * (0.7 + Math.random() * 0.8)
    gap *= 1.08
  }
}

/**
 * Programa la pista completa en `c`, empezando en `start` y durando `dur` segundos.
 * Ritmo del estribillo "Jingle bells, jingle bells, jingle all the way" (negra = 1 pulso).
 */
export function scheduleBells(c: BaseAudioContext, dest: AudioNode, start: number, dur: number) {
  const len = Math.floor(c.sampleRate * 0.3)
  const noise = c.createBuffer(1, len, c.sampleRate)
  const data = noise.getChannelData(0)
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1

  // [pulso de inicio, duración en pulsos]
  const rhythm: [number, number][] = [
    [0, 1], [1, 1], [2, 2],
    [4, 1], [5, 1], [6, 2],
    [8, 1], [9, 1.5], [10.5, 1], [11.5, 0.5],
    [12, 3],
  ]
  const beat = Math.min(0.34, (dur - 0.5) / 15)
  for (const [b, len2] of rhythm) {
    const when = start + 0.05 + b * beat
    if (when - start > dur - 0.3) break
    const accent = b % 4 === 0 ? 1 : 0.8
    shake(c, dest, noise, when, Math.min(0.22, len2 * beat * 0.6), accent)
    // las notas largas dejan un cascabeleo suave que se apaga
    if (len2 >= 2) {
      let t = 0.22
      let v = 0.4
      while (t < len2 * beat * 0.95) {
        shake(c, dest, noise, when + t, 0.06, v)
        t += 0.085 + Math.random() * 0.04
        v *= 0.82
      }
    }
  }
}

/** Reproduce los cascabeles durante `durationMs`; el sonido se desplaza de izquierda a derecha. Devuelve cómo detenerlos. */
export function playSleighBells(durationMs: number): () => void {
  if (typeof window === 'undefined') return () => {}
  const Ctor: AC | undefined =
    window.AudioContext || (window as unknown as { webkitAudioContext?: AC }).webkitAudioContext
  if (!Ctor) return () => {}
  ctx = ctx ?? new Ctor()
  const c = ctx
  if (c.state === 'suspended') void c.resume()

  const dur = durationMs / 1000
  const now = c.currentTime + 0.05

  const master = c.createGain()
  master.gain.setValueAtTime(0.0001, now)
  master.gain.linearRampToValueAtTime(0.8, now + 0.5)
  master.gain.setValueAtTime(0.8, now + Math.max(0.6, dur - 1.2))
  master.gain.linearRampToValueAtTime(0.0001, now + dur)

  // quita graves y evita que se sature cuando se juntan muchos golpes
  const hp = c.createBiquadFilter()
  hp.type = 'highpass'
  hp.frequency.value = 1600
  const comp = c.createDynamicsCompressor()
  comp.threshold.value = -18
  comp.ratio.value = 4

  const bus = c.createGain()
  bus.connect(hp)
  hp.connect(comp)
  comp.connect(master)

  if (typeof c.createStereoPanner === 'function') {
    const pan = c.createStereoPanner()
    pan.pan.setValueAtTime(-0.8, now)
    pan.pan.linearRampToValueAtTime(0.8, now + dur)
    master.connect(pan)
    pan.connect(c.destination)
  } else {
    master.connect(c.destination)
  }

  scheduleBells(c, bus, now, dur)

  return () => {
    try {
      master.gain.cancelScheduledValues(c.currentTime)
      master.gain.setTargetAtTime(0.0001, c.currentTime, 0.05)
    } catch {
      /* nada que detener */
    }
  }
}
