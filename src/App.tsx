import { useEffect, useState } from 'react'
import { Header } from '@/components/Header'
import { HeroSection } from '@/components/HeroSection'
import { TrustStrip } from '@/components/TrustStrip'
import { CareManifesto } from '@/components/CareManifesto'
import { DoctorProfile } from '@/components/DoctorProfile'
import { ServicesSection } from '@/components/ServicesSection'
import { AppointmentSection } from '@/components/AppointmentSection'
import { LocationSection } from '@/components/LocationSection'
import { FAQSection } from '@/components/FAQSection'
import { FinalCTA } from '@/components/FinalCTA'
import { CookieBanner } from '@/components/CookieBanner'
import { FloatingWhatsApp, ScrollProgress, SectionDots } from '@/components/shared'

export default function App() {
  const [floating, setFloating] = useState(false)
  useEffect(() => {
    const on = () => setFloating(window.scrollY > 600)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <>
      <ScrollProgress />
      <Header />
      <main>
        <div className="flex flex-col" style={{ height: 'calc(100dvh - var(--cookie-h, 0px))' }}>
          <HeroSection />
          <TrustStrip />
        </div>
        <CareManifesto />
        <DoctorProfile />
        <ServicesSection />
        <AppointmentSection />
        <LocationSection />
        <FAQSection />
        <FinalCTA />
      </main>
      <SectionDots />
      <FloatingWhatsApp visible={floating} />
      <CookieBanner />
    </>
  )
}
