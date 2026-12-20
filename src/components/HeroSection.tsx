import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useAnimationFrame } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { doctor } from '@/data/doctor'
import { dur, ease, dist, stagger } from '@/lib/motion'
import { photoDraCut, photoDraCutSet, draCutRatio } from '@/assets/dra3d'
import { photoOffice, photoOfficeSet } from '@/assets/office'
import { Blob, WhatsAppCTA } from './shared'

const lines = ['Pediatria com', 'ciência e afeto,', 'sem pressa.']

export function HeroSection() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const colRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    // Posiciona a Dra. à esquerda do laptop do fundo, de acordo com o tamanho da tela
    const A = 2.09375, LAPTOP_LEFT = 0.826
    const fit = () => {
      const sec = ref.current, col = colRef.current
      if (!sec || !col) return
      const W = sec.clientWidth, H = sec.clientHeight
      col.style.transform = 'none'
      if (W < 1024) return
      const img = col.querySelector('img')
      if (!img) return
      const Wi = Math.max(W, H * A)
      const lapLeft = (W - Wi) + LAPTOP_LEFT * Wi
      const right = img.getBoundingClientRect().right
      const shift = Math.max(Math.min(0, lapLeft - 20 - right), -(W < 1200 ? 0.05 : 0.14) * W)
      col.style.transform = `translateX(${shift}px)`
    }
    fit()
    const t = window.setTimeout(fit, 4200)
    window.addEventListener('resize', fit)
    return () => { window.clearTimeout(t); window.removeEventListener('resize', fit) }
  }, [])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
    const bgY = useTransform(scrollYProgress, [0, 1], [0, -50])
  const textY = useTransform(scrollYProgress, [0, 1], [0, 30])
  const rise = (i: number, d = 0.35) => reduce ? {} : { initial: { opacity: 0, y: dist.md }, animate: { opacity: 1, y: 0 }, transition: { duration: dur.base, ease, delay: d + i * stagger } }

  return (
    <section ref={ref} id="inicio" className="snap-section relative !min-h-0 min-h-0 w-full flex-1 overflow-hidden bg-bege">
      <div aria-hidden="true" className="absolute inset-0">
        <img src={photoOffice} srcSet={photoOfficeSet} sizes="100vw" alt="Ambiente de consultório pediátrico" fetchPriority="high" decoding="async" className="h-full w-full object-cover object-center lg:object-right" />
        <div className="absolute inset-0 bg-gradient-to-b from-bege/85 via-bege/65 to-bege/80 lg:bg-gradient-to-r lg:from-bege/95 lg:via-bege/60 lg:to-bege/10" />
      </div>
      <motion.div aria-hidden="true" style={reduce ? undefined : { y: bgY }} className="absolute inset-0" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
        <Blob className="-right-32 -top-24 w-[34rem] opacity-60" color="#C9D4C2" />
        <Blob className="-bottom-40 -left-28 w-[28rem] opacity-50" color="#DCC5B5" variant={1} />
      </motion.div>

      <div className="relative mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col gap-3 px-5 sm:px-8 lg:gap-4">
        <div className="grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)] gap-3 sm:gap-5 lg:grid-cols-12 lg:grid-rows-1 lg:gap-8">
          <motion.div style={reduce ? undefined : { y: textY }} className="flex flex-col justify-center lg:col-span-7 lg:pr-10">
            <motion.p {...rise(0, 0.2)} className="mb-2 hidden text-[11px] font-semibold uppercase tracking-[0.3em] text-sage-deep sm:block lg:mb-5">
              Pediatra em São José dos Campos · região do Aquarius
            </motion.p>
            <h1 className="t-hero text-[clamp(1.75rem,7.6vw,2.6rem)] font-medium leading-[1.04] text-forest sm:text-[clamp(2.2rem,6vw,3.4rem)]">
              {lines.map((l, i) => (
                <span key={l} className="block overflow-hidden pb-0.5">
                  <motion.span className="block" initial={reduce ? false : { y: '105%' }} animate={{ y: 0 }} transition={{ duration: dur.editorial, ease, delay: 0.35 + i * 0.12 }}>
                    {i === 2 ? <em className="italic text-sage-deep">{l}</em> : l}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.p {...rise(4, 0.5)} className="mt-2 max-w-lg text-[13px] leading-snug text-forest/80 sm:mt-4 sm:text-lg sm:leading-relaxed lg:mt-6">
              Consultas particulares de 50 minutos, com tempo para ouvir, examinar com calma e orientar por escrito. Do pré-natal à adolescência.
            </motion.p>
            <motion.div {...rise(6, 0.6)} className="mt-3 hidden flex-row items-center gap-3 sm:mt-5 lg:mt-8 lg:flex">
              <WhatsAppCTA source="hero" event="cta_principal">Agendar consulta</WhatsAppCTA>
              <a href="#sobre" className="group hidden min-h-12 items-center justify-center gap-2 px-4 text-sm font-semibold text-forest sm:inline-flex">
                Conheça a Dra. Jade
                <ArrowDown size={16} className="transition-transform duration-200 group-hover:translate-y-1" aria-hidden="true" />
              </a>
            </motion.div>
          </motion.div>

          <div ref={colRef} className="relative flex min-h-0 flex-col items-center lg:col-span-5">
            <Dra3D reduce={!!reduce} />
            <div className="relative z-10 -mt-16 w-fit sm:-mt-24 max-w-full shrink-0 lg:min-w-[58svh] rounded-2xl bg-bege-paper/85 px-4 py-2 text-center shadow-sm backdrop-blur-sm sm:px-5 sm:py-2.5">
              <p className="font-display text-lg font-semibold leading-tight text-forest sm:text-2xl">Dra. Jade Rodrigues - Pediatra</p>
              <p className="mt-0.5 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-sage-deep sm:mt-1 sm:text-xs sm:tracking-[0.14em] lg:whitespace-nowrap">Atendimento Particular em São José dos Campos</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Dra3D({ reduce }: { reduce: boolean }) {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const done = useRef(false)
  const sx = useSpring(mx, { stiffness: 70, damping: 14 })
  const sy = useSpring(my, { stiffness: 70, damping: 14 })
  const rotY = useTransform(sx, [-1, 1], [-22, 22])
  const rotX = useTransform(sy, [-1, 1], [10, -10])
  const shift = useTransform(sx, [-1, 1], [-14, 14])
  const scale = useTransform(sy, [-1, 1], [0.99, 1.03])
  // movimento só durante a entrada (~3,6s), depois a foto fica estática
  useAnimationFrame((t) => {
    if (reduce || done.current) return
    const D = 3600
    if (t >= D) { done.current = true; mx.set(0); my.set(0); return }
    const k = 1 - t / D
    const amp = k * k
    mx.set(Math.sin(t / 380) * 0.95 * amp)
    my.set(Math.cos(t / 520) * 0.5 * amp)
  })
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, ease, delay: 0.45 }}
      className="flex min-h-0 w-full flex-1 justify-center [perspective:900px]"
    >
      <div className="relative h-full aspect-[4/5] max-w-full">
        <div className="absolute inset-x-0 bottom-12 flex h-[calc(104%-3rem)] justify-center sm:bottom-16 sm:h-[calc(104%-4rem)]">
          <motion.img
            src={photoDraCut}
            srcSet={photoDraCutSet}
            sizes="(max-width: 1023px) 62vw, 420px"
            width={864}
            height={Math.round(864 / draCutRatio)}
            alt="Retrato da Dra. Jade Rodrigues, pediatra"
            fetchPriority="high"
            draggable={false}
            style={reduce ? undefined : { rotateY: rotY, rotateX: rotX, x: shift, scale, transformOrigin: '50% 80%' }}
            className="h-full w-auto max-w-none select-none object-contain"
          />
        </div>
      </div>
    </motion.div>
  )
}
