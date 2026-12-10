import { NextRequest, NextResponse } from 'next/server'
import { redisConfig } from '@/lib/panel-auth'
import { saveLead } from '@/lib/leads-store'
import { ARRAIGO_PDF_B64 } from '@/lib/resource-arraigo-b64'

export const dynamic = 'force-dynamic'

// Recursos descargables disponibles (se entregan solo después de dejar nombre y WhatsApp).
const RESOURCES: Record<string, { file: string; b64: string }> = {
  'lista-arraigo': { file: 'Lista_de_lazos_con_Honduras_Genius_Visa.pdf', b64: ARRAIGO_PDF_B64 },
}

const MAX_PER_HOUR = 5
const err = (status: number, error: string) => NextResponse.json({ error }, { status, headers: { 'Cache-Control': 'no-store' } })

async function overLimit(ip: string): Promise<boolean> {
  const cfg = redisConfig()
  if (!cfg) return false
  try {
    const key = encodeURIComponent(`recurso_rate:${ip}`)
    const r = await fetch(`${cfg.url}/incr/${key}`, { headers: cfg.headers, cache: 'no-store' })
    const n = Number((await r.json())?.result)
    if (n === 1) await fetch(`${cfg.url}/expire/${key}/3600`, { headers: cfg.headers, cache: 'no-store' })
    return n > MAX_PER_HOUR
  } catch { return false }
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try { body = await req.json() } catch { return err(400, 'Solicitud no válida') }

  // Campo trampa para bots: las personas no lo ven ni lo llenan.
  if (typeof body.website === 'string' && body.website.trim() !== '') return err(400, 'Solicitud no válida')

  const resource = typeof body.resource === 'string' ? body.resource : ''
  const res = RESOURCES[resource]
  if (!res) return err(404, 'Recurso no encontrado')

  const name = typeof body.name === 'string' ? body.name.replace(/\s+/g, ' ').trim().slice(0, 80) : ''
  const phone = typeof body.phone === 'string' ? body.phone.replace(/[^\d+]/g, '').slice(0, 20) : ''
  const digits = phone.replace(/\D/g, '')
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase().slice(0, 120) : ''
  if (name.length < 2) return err(400, 'Escribe tu nombre')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return err(400, 'Escribe un correo electrónico válido')
  if (digits.length < 8 || digits.length > 15) return err(400, 'Escribe un número de WhatsApp válido')
  if (body.consent !== true) return err(400, 'Debes aceptar el uso de tus datos para recibir el recurso')

  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'desconocida'
  if (await overLimit(ip)) return err(429, 'Demasiados intentos. Intenta de nuevo en una hora.')

  const source = typeof body.source === 'string' ? body.source.replace(/[^a-z0-9\-/]/gi, '').slice(0, 80) : ''
  // Si el guardado falla igual se entrega el archivo: la persona no debe quedarse sin su recurso.
  await saveLead({ name, email, phone, resource, source })

  return new NextResponse(Buffer.from(res.b64, 'base64'), {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${res.file}"`,
      'Cache-Control': 'no-store',
    },
  })
}
