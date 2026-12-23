'use client'
import { useState } from 'react'

const ACCENT = '#C9A84C'
const WA_URL = 'https://wa.me/50497410936'

export type DownloadInfo = { id: string; title: string; text: string; button: string }

export function LeadDownload({ info, source }: { info: DownloadInfo; source: string }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [consent, setConsent] = useState(false)
  const [website, setWebsite] = useState('') // campo trampa para bots
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [done, setDone] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (busy) return
    setErr('')
    if (name.trim().length < 2) { setErr('Escribe tu nombre.'); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) { setErr('Escribe un correo electrónico válido.'); return }
    if (phone.replace(/\D/g, '').length < 8) { setErr('Escribe un número de WhatsApp válido, con código de país si es de otro país.'); return }
    if (!consent) { setErr('Para enviarte el archivo necesitamos tu autorización para usar tus datos.'); return }
    setBusy(true)
    try {
      const res = await fetch('/api/recurso', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resource: info.id, name, email, phone, consent, website, source }),
      })
      if (!res.ok) {
        let msg = 'No pudimos preparar el archivo. Intenta de nuevo en unos minutos.'
        try { const j = await res.json(); if (j?.error) msg = j.error } catch {}
        setErr(msg); setBusy(false); return
      }
      const blob = await res.blob()
      const a = document.createElement('a')
      const cd = res.headers.get('Content-Disposition') || ''
      const m = /filename="([^"]+)"/.exec(cd)
      a.href = URL.createObjectURL(blob)
      a.download = m ? m[1] : 'recurso.pdf'
      document.body.appendChild(a); a.click(); a.remove()
      setTimeout(() => URL.revokeObjectURL(a.href), 5000)
      setDone(true)
    } catch {
      setErr('No pudimos preparar el archivo. Revisa tu conexión e intenta de nuevo.')
    }
    setBusy(false)
  }

  const field = 'w-full rounded-xl border border-[#1A3A3A]/20 bg-white px-4 py-3 text-sm text-[#1A3A3A] outline-none focus:border-[#C9A84C] placeholder:text-[#1A3A3A]/35'

  return (
    <section className="bg-[#F8F6F1] py-16 px-6" aria-labelledby="descarga-titulo">
      <div className="max-w-3xl mx-auto rounded-2xl bg-white p-8 md:p-10 shadow-sm border-t-4" style={{ borderColor: ACCENT }}>
        <span className="inline-block text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: 'var(--color-gold-ink)' }}>Recurso gratuito · PDF</span>
        <h2 id="descarga-titulo" className="font-heading text-2xl md:text-3xl text-[#1A3A3A] font-bold mb-3">{info.title}</h2>
        <p className="text-[#1A3A3A]/70 leading-relaxed mb-6">{info.text}</p>

        {done ? (
          <div role="status" className="rounded-xl bg-[#F8F6F1] p-6">
            <p className="font-bold text-[#1A3A3A] mb-2">Listo, tu descarga comenzó.</p>
            <p className="text-sm text-[#1A3A3A]/70 leading-relaxed mb-4">Si no se abrió, revisa la carpeta de descargas de tu dispositivo. Y si quieres que un asesor revise tu caso, puedes escribirnos.</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="/evaluacion" className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-bold text-[#1A3A3A] hover:opacity-90" style={{ backgroundColor: ACCENT }}>Evaluar mi perfil gratis →</a>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full border-2 border-[#1A3A3A] px-6 py-3 text-sm font-medium text-[#1A3A3A] hover:bg-[#1A3A3A] hover:text-white transition-colors">Hablar con un asesor</a>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="ld-name" className="block text-sm font-medium text-[#1A3A3A] mb-1.5">Tu nombre</label>
                <input id="ld-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} maxLength={80} className={field} placeholder="Nombre y apellido" />
              </div>
              <div>
                <label htmlFor="ld-phone" className="block text-sm font-medium text-[#1A3A3A] mb-1.5">Tu WhatsApp</label>
                <input id="ld-phone" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={20} className={field} placeholder="+504 9999-9999" />
              </div>
            </div>
            <div>
              <label htmlFor="ld-email" className="block text-sm font-medium text-[#1A3A3A] mb-1.5">Tu correo electrónico</label>
              <input id="ld-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={120} className={field} placeholder="tucorreo@ejemplo.com" />
            </div>
            {/* Campo trampa: oculto para personas */}
            <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
              <label>Sitio web<input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
            </div>
            <label className="flex items-start gap-3 text-sm text-[#1A3A3A]/75 leading-relaxed cursor-pointer">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 size-4 accent-[#C9A84C] shrink-0" />
              <span>Autorizo a Genius Visa Consultants a usar mi nombre, correo y WhatsApp para enviarme este recurso y contactarme sobre mi trámite de visa. Puedo pedir que borren mis datos cuando quiera. <a href="/privacidad" className="underline">Política de privacidad</a>.</span>
            </label>
            {err && <p role="alert" className="text-sm text-[#B42318]">{err}</p>}
            <button type="submit" disabled={busy} className="inline-flex items-center justify-center rounded-full px-8 py-4 text-sm font-bold text-[#1A3A3A] hover:opacity-90 disabled:opacity-60" style={{ backgroundColor: ACCENT }}>
              {busy ? 'Preparando tu archivo…' : info.button}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
