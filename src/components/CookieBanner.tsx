import { useEffect, useRef, useState } from 'react'

const KEY = 'cookies_meta'
declare global { interface Window { metaConsent?: (v: 'sim' | 'nao') => void } }

export function CookieBanner() {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    try { if (!localStorage.getItem(KEY)) setOpen(true) } catch { setOpen(true) }
    const reopen = () => setOpen(true)
    window.addEventListener('cookies:abrir', reopen)
    return () => window.removeEventListener('cookies:abrir', reopen)
  }, [])
  // A faixa reserva o próprio espaço (--cookie-h): a primeira tela encolhe e o botão flutuante sobe, nada fica coberto
  useEffect(() => {
    const root = document.documentElement
    const el = box.current
    if (!open || !el) { root.style.setProperty('--cookie-h', '0px'); return }
    const apply = () => root.style.setProperty('--cookie-h', `${el.offsetHeight}px`)
    apply()
    const ro = new ResizeObserver(apply)
    ro.observe(el)
    return () => { ro.disconnect(); root.style.setProperty('--cookie-h', '0px') }
  }, [open])
  if (!open) return null
  const choose = (v: 'sim' | 'nao') => { window.metaConsent?.(v); setOpen(false) }
  return (
    <div ref={box} role="region" aria-label="Aviso de cookies" className="fixed inset-x-0 bottom-0 z-[60] flex flex-col gap-1.5 border-t border-forest/15 bg-bege-paper px-3 py-2 text-forest shadow-[0_-4px_14px_rgba(53,72,61,0.08)] sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:py-2.5">
      <p className="text-[11.5px] leading-snug text-forest/85 sm:text-[13px]">Usamos o Pixel da Meta só para medir anúncios, sem remarketing.</p>
      <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
        <button type="button" onClick={() => window.dispatchEvent(new Event('privacidade:abrir'))} className="text-[11.5px] underline underline-offset-4 sm:text-[13px]">Política de privacidade</button>
        <div className="flex gap-2">
          <button type="button" onClick={() => choose('sim')} className="h-8 rounded-full bg-forest px-4 text-xs font-semibold text-bege-paper sm:h-9 sm:text-[13px]">Aceitar</button>
          <button type="button" onClick={() => choose('nao')} className="h-8 rounded-full px-4 text-xs font-semibold text-forest ring-1 ring-forest/30 sm:h-9 sm:text-[13px]">Recusar</button>
        </div>
      </div>
    </div>
  )
}
