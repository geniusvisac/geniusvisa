import { redisConfig } from '@/lib/panel-auth'

export type Lead = { name: string; email: string; phone: string; resource: string; source: string; consent: true; createdAt: string }

/** Guarda un contacto de recurso descargable en Upstash (SET + ZADD al índice). Nunca lanza error. */
export async function saveLead(data: Omit<Lead, 'createdAt' | 'consent'>): Promise<boolean> {
  const cfg = redisConfig()
  if (!cfg) return false
  const id = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
  try {
    const lead: Lead = { ...data, consent: true, createdAt: new Date().toISOString() }
    const setRes = await fetch(`${cfg.url}/set/${id}`, { method: 'POST', headers: cfg.headers, body: JSON.stringify(lead), cache: 'no-store' })
    const setJson = await setRes.json()
    if (setJson?.result !== 'OK') { console.error('SET lead falló:', JSON.stringify(setJson)); return false }
    const zRes = await fetch(`${cfg.url}/zadd/leads_idx/${Date.now()}/${id}`, { method: 'POST', headers: cfg.headers, cache: 'no-store' })
    const zJson = await zRes.json()
    if (zJson?.error) { console.error('ZADD lead falló:', JSON.stringify(zJson)); return false }
    return true
  } catch (e) {
    console.error('Error al guardar el contacto:', e instanceof Error ? e.message : String(e))
    return false
  }
}
