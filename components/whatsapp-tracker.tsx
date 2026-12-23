'use client'
import { useEffect } from 'react'
import { track } from '@/lib/track'

const WA_NUMBER = '50497410936'

/** Registra cada toque en un enlace al WhatsApp de Genius, en cualquier página. */
export function WhatsappTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href*="wa.me/"]')
      if (!link?.getAttribute('href')?.includes(`wa.me/${WA_NUMBER}`)) return
      track('whatsapp_click', { pagina: window.location.pathname })
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])
  return null
}
