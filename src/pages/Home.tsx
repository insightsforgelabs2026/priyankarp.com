import { useCallback, useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initLenis } from '@/lib/scroll'
import Cursor from '@/sections/Cursor'
import Preloader from '@/sections/Preloader'
import Header from '@/sections/Header'
import Hero from '@/sections/Hero'
import Marquee from '@/sections/Marquee'
import About from '@/sections/About'
import Work from '@/sections/Work'
import Services from '@/sections/Services'
import Kinetic from '@/sections/Kinetic'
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
    <div className="bg-[var(--ink)] text-[var(--paper)]">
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
          className="font-display text-2xl uppercase md:text-4xl"
          duration={36}
        />
        <About />
        <Work />
        <Services />
        <Kinetic />
        <Process />
        <Marquee
          items={['DawnPulse', 'FrameworkFirst', 'Your product next?']}
          className="font-mono2 text-xs text-[var(--paper-dim)]"
          duration={24}
          reverse
        />
        <Footer />
      </main>
    </div>
  )
}
