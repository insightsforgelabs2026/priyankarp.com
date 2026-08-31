import { useCallback, useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initLenis } from '@/lib/scroll'
import Cursor from '@/sections/Cursor'
import Preloader from '@/sections/Preloader'
import Layout from '@/sections/Layout'
import Hero from '@/sections/Hero'
import Marquee from '@/sections/Marquee'
import Services from '@/sections/Services'
import Why from '@/sections/Why'
import Process from '@/sections/Process'
import WorkTeaser from '@/sections/WorkTeaser'
import StudioTeaser from '@/sections/StudioTeaser'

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
    <>
      <Cursor />
      {!loaded && <Preloader onDone={handleDone} />}
      <Layout>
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
        <StudioTeaser />
        <Services preview />
        <WorkTeaser />
        <Why />
        <Process />
      </Layout>
    </>
  )
}
