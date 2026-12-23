/**
 * Envía un evento a Google Analytics (GA4).
 * Solo datos generales: nunca nombre, correo, teléfono, puntaje ni respuestas de la evaluación.
 */
export function track(event: string, params: Record<string, string | number> = {}) {
  if (typeof window === 'undefined') return
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag
  try { gtag?.('event', event, params) } catch { /* la medición nunca debe afectar al visitante */ }
}
