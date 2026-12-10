'use client'
import { useState } from 'react'

type LeadRow = { id: string; name: string; email?: string; phone: string; resource: string; source: string; createdAt: string }

const RESOURCE_NAMES: Record<string, string> = { 'lista-arraigo': 'Lista de lazos (arraigo)' }

export function PanelLeads({ pass }: { pass: string }) {
  const [open, setOpen] = useState(false)
  const [rows, setRows] = useState<LeadRow[] | null>(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [confirmId, setConfirmId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)

  const load = async () => {
    setBusy(true); setErr('')
    try {
      const res = await fetch('/api/get-leads', { headers: { 'x-panel-password': encodeURIComponent(pass) }, cache: 'no-store' })
      if (!res.ok) throw new Error('HTTP ' + res.status)
      const j = await res.json()
      setRows(j.leads || [])
    } catch (e) { setErr(e instanceof Error ? e.message : 'Error al cargar') }
    setBusy(false)
  }

  const remove = async (id: string) => {
    setDeleting(true); setErr('')
    try {
      const res = await fetch('/api/delete-leads', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-panel-password': encodeURIComponent(pass) }, body: JSON.stringify({ ids: [id] }) })
      const j = await res.json().catch(() => ({}))
      if (!res.ok || !j.deleted) throw new Error(j.error || 'No se pudo eliminar')
      setRows((r) => (r ? r.filter((x) => x.id !== id) : r))
    } catch (e) { setErr(e instanceof Error ? e.message : 'No se pudo eliminar') }
    setConfirmId(null); setDeleting(false)
  }

  const toggle = () => { const n = !open; setOpen(n); if (n && rows === null) load() }

  const waLink = (phone: string) => {
    const d = phone.replace(/\D/g, '')
    return `https://wa.me/${d.length === 8 ? '504' + d : d}`
  }
  const fecha = (iso: string) => { try { return new Date(iso).toLocaleString('es-HN', { dateStyle: 'short', timeStyle: 'short' }) } catch { return iso } }

  const csv = () => {
    if (!rows) return
    const esc = (v: string) => `"${String(v).replace(/"/g, '""')}"`
    const lines = [['Fecha', 'Nombre', 'Correo', 'WhatsApp', 'Recurso', 'Página'].map(esc).join(',')].concat(rows.map((r) => [fecha(r.createdAt), r.name, r.email || '', r.phone, RESOURCE_NAMES[r.resource] || r.resource, r.source].map(esc).join(',')))
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob(['﻿' + lines.join('\n')], { type: 'text/csv;charset=utf-8' }))
    a.download = `contactos_recursos_${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
  }

  return (
    <div className="mb-6">
      <button onClick={toggle} className="border border-white/20 text-white/70 text-sm px-4 py-2 rounded-xl hover:bg-white/5">
        {open ? '▾' : '▸'} Contactos de recursos descargables{rows ? ` (${rows.length})` : ''}
      </button>
      {open && (
        <div className="mt-3 rounded-xl border border-white/10 bg-white/5 p-4">
          {busy && <p className="text-white/50 text-sm">Cargando…</p>}
          {err && <p className="text-red-400 text-sm">{err}</p>}
          {rows && rows.length === 0 && !busy && <p className="text-white/40 text-sm">Aún nadie ha descargado un recurso.</p>}
          {rows && rows.length > 0 && (
            <>
              <div className="flex justify-end mb-2"><button onClick={csv} className="border border-white/20 text-white/60 text-xs px-3 py-1.5 rounded-lg hover:bg-white/5">↓ CSV</button></div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead><tr className="border-b border-white/10">{['Fecha', 'Nombre', 'Correo', 'WhatsApp', 'Recurso', ''].map((h, i) => <th key={i} className="text-left py-2 px-3 text-xs font-bold uppercase tracking-wider text-white/35">{h}</th>)}</tr></thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.id} className="border-b border-white/5">
                        <td className="py-2 px-3 text-white/50 whitespace-nowrap">{fecha(r.createdAt)}</td>
                        <td className="py-2 px-3 text-white/90">{r.name}</td>
                        <td className="py-2 px-3">{r.email ? <a href={`mailto:${r.email}`} className="text-[#3DB89E] hover:underline">{r.email}</a> : <span className="text-white/25">—</span>}</td>
                        <td className="py-2 px-3"><a href={waLink(r.phone)} target="_blank" rel="noopener noreferrer" className="text-[#3DB89E] hover:underline">{r.phone}</a></td>
                        <td className="py-2 px-3 text-white/60">{RESOURCE_NAMES[r.resource] || r.resource}</td>
                        <td className="py-2 px-3 text-right whitespace-nowrap">
                          {confirmId === r.id ? (
                            <span className="inline-flex items-center gap-2 text-xs">
                              <span className="text-white/60">¿Eliminar?</span>
                              <button onClick={() => remove(r.id)} disabled={deleting} className="text-red-400 font-bold hover:underline disabled:opacity-50">{deleting ? '…' : 'Sí'}</button>
                              <button onClick={() => setConfirmId(null)} disabled={deleting} className="text-white/50 hover:underline">No</button>
                            </span>
                          ) : (
                            <button onClick={() => setConfirmId(r.id)} aria-label={`Eliminar el registro de ${r.name}`} className="text-xs text-white/40 hover:text-red-400">Eliminar</button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}
