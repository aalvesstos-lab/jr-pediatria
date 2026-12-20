import { Baby, Clock, MapPin, Star } from 'lucide-react'
import { MAPS_URL, track } from '@/data/doctor'

const items = [
  { icon: Star, text: '5,0 no Google', href: MAPS_URL },
  { icon: Clock, text: 'Consulta de 50 minutos' },
  { icon: Baby, text: 'Consulta pré-natal' },
  { icon: MapPin, text: 'Região do Aquarius, dentro da Amo Vacinas' },
]

export function TrustStrip() {
  return (
    <section aria-label="Informações do atendimento" className="relative z-10 shrink-0 border-t border-areia bg-bege-paper">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-3 gap-y-2.5 px-4 py-3 sm:px-8 lg:grid-cols-4 lg:gap-6 lg:py-4">
        {items.map(({ icon: Icon, text, href }) => {
          const inner = (
            <>
              <Icon size={18} strokeWidth={1.6} className={`shrink-0 text-sage-deep ${Icon === Star ? "fill-forest text-forest" : ""}`} aria-hidden="true" />
              <span className="text-[12px] font-medium leading-tight text-forest sm:text-sm">{text}</span>
            </>
          )
          return (
            <li key={text} className="flex">
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" onClick={() => track('clique_google_avaliacao')} className="flex items-center gap-2.5 underline-offset-4 hover:underline">{inner}</a>
              ) : (
                <div className="flex items-center gap-2.5">{inner}</div>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
