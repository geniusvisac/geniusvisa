import { NextRequest, NextResponse } from 'next/server'
import { checkPanelAuth, redisConfig } from '@/lib/panel-auth'

export const dynamic = 'force-dynamic'
const NO_STORE = { 'Cache-Control': 'no-store' }

export async function GET(req: NextRequest) {
  const auth = await checkPanelAuth(req)
  if (!auth.ok) return NextResponse.json({ error: auth.error }, { status: auth.status, headers: NO_STORE })

  try {
    const cfg = redisConfig()
    if (!cfg) return NextResponse.json({ leads: [] }, { headers: NO_STORE })
    const keysRes = await fetch(`${cfg.url}/zrange/leads_idx/0/-1/rev`, { headers: cfg.headers, cache: 'no-store' })
    const keys: string[] = (await keysRes.json()).result || []
    const results = await Promise.all(
      keys.slice(0, 300).map(async (key) => {
        try {
          const res = await fetch(`${cfg.url}/get/${encodeURIComponent(key)}`, { headers: cfg.headers, cache: 'no-store' })
          const data = await res.json()
          return data.result ? { id: key, ...JSON.parse(data.result) } : null
        } catch { return null }
      })
    )
    return NextResponse.json({ leads: results.filter(Boolean) }, { headers: NO_STORE })
  } catch {
    return NextResponse.json({ leads: [], error: 'Error al leer la base de datos' }, { status: 500, headers: NO_STORE })
  }
}
