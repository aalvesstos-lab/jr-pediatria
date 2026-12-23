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
  // No celular o aviso ocupa a base da tela: o botão flutuante de WhatsApp sobe para ficar acima dele
  useEffect(() => {
    const root = document.documentElement
    const el = box.current
    if (!open || !el) { root.style.setProperty('--cookie-h', '0px'); return }
    const mq = window.matchMedia('(max-width: 639px)')
    const apply = () => root.style.setProperty('--cookie-h', mq.matches ? `${el.offsetHeight + 12}px` : '0px')
    apply()
    const ro = new ResizeObserver(apply)
    ro.observe(el)
    mq.addEventListener('change', apply)
    return () => { ro.disconnect(); mq.removeEventListener('change', apply); root.style.setProperty('--cookie-h', '0px') }
  }, [open])
  if (!open) return null
  const choose = (v: 'sim' | 'nao') => { window.metaConsent?.(v); setOpen(false) }
  return (
    <div ref={box} role="region" aria-label="Aviso de cookies" className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl rounded-2xl bg-bege-paper p-3 text-forest shadow-lg ring-1 ring-forest/15 sm:left-6 sm:right-auto sm:bottom-6 sm:mx-0 sm:p-5">
      <p className="text-[12.5px] leading-snug text-forest/85 sm:text-sm">
        Se você permitir, usamos o Pixel da Meta só para medir visitas e cliques no WhatsApp dos anúncios. Sem remarketing. Detalhes na política de privacidade.
      </p>
      <div className="mt-2.5 flex gap-2">
        <button type="button" onClick={() => choose('sim')} className="min-h-9 flex-1 rounded-full bg-forest px-5 text-sm font-semibold text-bege-paper sm:flex-none">Aceitar</button>
        <button type="button" onClick={() => choose('nao')} className="min-h-9 flex-1 rounded-full px-5 text-sm font-semibold text-forest ring-1 ring-forest/30 sm:flex-none">Recusar</button>
      </div>
    </div>
  )
}
