import { useCallback, useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initLenis } from '@/lib/scroll'
import Cursor from '@/sections/Cursor'
import Preloader from '@/sections/Preloader'
import Header from '@/sections/Header'
import Hero from '@/sections/Hero'
import Marquee from '@/sections/Marquee'
import Studio from '@/sections/Studio'
import Services from '@/sections/Services'
import Work from '@/sections/Work'
import Why from '@/sections/Why'
import Process from '@/sections/Process'
import Footer from '@/sections/Footer'

export default function Home() {
  const [loaded, setLoaded] = useState(false)
  const handleDone = useCallback(() => {
    setLoaded(true)
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [])

  useEffect(() => {
    initLenis()
  }, [])

  return (
    <div className="bg-[var(--navy)] text-[var(--paper)]">
      <Cursor />
      {!loaded && <Preloader onDone={handleDone} />}
      <Header />
      <main>
        <Hero started={loaded} />
        <Marquee
          items={[
            'UX Strategy',
            'Product Design',
            'Design Systems',
            'UX Research',
            'Interaction Design',
            'Prototyping',
          ]}
          className="border-y border-[var(--line)] bg-[var(--navy)] py-4 font-mono2 text-xs uppercase tracking-[0.16em] text-[var(--paper-dim)]"
          duration={34}
        />
        <Studio />
        <Services />
        <Work />
        <Why />
        <Process />
        <Footer />
      </main>
    </div>
  )
}
