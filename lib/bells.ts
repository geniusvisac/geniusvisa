/**
 * Cascabeles de trineo sintetizados con Web Audio (sin archivos de sonido).
 * Solo se llama desde un clic del visitante: los navegadores bloquean el audio automático.
 */
let ctx: AudioContext | null = null

type AC = typeof AudioContext

function ring(c: AudioContext, dest: AudioNode, when: number, f: number, vol: number) {
  // Tres parciales inarmónicos con caída rápida = tintineo metálico
  const partials: [number, number, number][] = [
    [1, 1, 0.5],
    [2.76, 0.5, 0.28],
    [5.4, 0.25, 0.14],
  ]
  for (const [mult, amp, decay] of partials) {
    const freq = f * mult
    if (freq > 11000) continue
    const o = c.createOscillator()
    o.type = 'sine'
    o.frequency.value = freq
    const g = c.createGain()
    g.gain.setValueAtTime(0.0001, when)
    g.gain.linearRampToValueAtTime(vol * amp * 0.1, when + 0.004)
    g.gain.exponentialRampToValueAtTime(0.0001, when + decay)
    o.connect(g)
    g.connect(dest)
    o.start(when)
    o.stop(when + decay + 0.05)
  }
}

/** Reproduce cascabeles durante `durationMs`; el sonido se desplaza de izquierda a derecha. Devuelve cómo detenerlos. */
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
  master.gain.linearRampToValueAtTime(0.9, now + 0.7)
  master.gain.setValueAtTime(0.9, now + Math.max(0.8, dur - 1.4))
  master.gain.linearRampToValueAtTime(0.0001, now + dur)

  if (typeof c.createStereoPanner === 'function') {
    const pan = c.createStereoPanner()
    pan.pan.setValueAtTime(-0.8, now)
    pan.pan.linearRampToValueAtTime(0.8, now + dur)
    master.connect(pan)
    pan.connect(c.destination)
  } else {
    master.connect(c.destination)
  }

  const notes = [2093, 2349, 2637, 3136, 3520, 4186]
  let t = 0.05
  while (t < dur - 0.3) {
    // una sacudida: 3 a 5 tintineos seguidos, luego una pausa corta (como el trote de los renos)
    const n = 3 + Math.floor(Math.random() * 3)
    for (let k = 0; k < n; k++) {
      const when = now + t + k * (0.055 + Math.random() * 0.03)
      ring(c, master, when, notes[Math.floor(Math.random() * notes.length)], 0.35 + Math.random() * 0.35)
    }
    t += 0.36 + Math.random() * 0.14
  }

  return () => {
    try {
      master.gain.cancelScheduledValues(c.currentTime)
      master.gain.setTargetAtTime(0.0001, c.currentTime, 0.05)
    } catch {
      /* nada que detener */
    }
  }
}
