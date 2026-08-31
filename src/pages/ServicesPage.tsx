import { useEffect } from 'react'
import { initLenis } from '@/lib/scroll'
import Cursor from '@/sections/Cursor'
import Layout from '@/sections/Layout'
import Services from '@/sections/Services'
import Process from '@/sections/Process'
import Why from '@/sections/Why'
import { Fade } from '@/components/anim'
import { mailto } from '@/lib/site'

export default function ServicesPage() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <>
      <Cursor />
      <Layout>
        <section className="cosmos relative overflow-hidden px-5 py-24 md:px-10 md:py-32">
          <div className="relative z-10 mx-auto max-w-6xl">
            <Fade>
              <p className="font-mono2 text-[11px] uppercase tracking-[0.14em] text-[var(--violet)]">
                Services
              </p>
              <h1 className="mt-6 max-w-4xl text-5xl font-extralight leading-[1.08] tracking-[-0.015em] text-white md:text-8xl">
                Deep in <span className="grad-text font-light">UX.</span>
                <br />
                Expanding by design.
              </h1>
              <p className="mt-8 max-w-xl text-base font-light leading-relaxed text-[var(--paper-dim)] md:text-lg">
                The studio is UX-only right now — research, product design,
                systems and strategy. Websites, brand and engineering
                capabilities unlock as the practice grows. Every service below
                is delivered by a principal designer, never delegated.
              </p>
              <div className="mt-10">
                <a href={mailto('Services enquiry')} data-cursor="Ask" className="btn-pill">
                  Ask about a service <span aria-hidden>→</span>
                </a>
              </div>
            </Fade>
          </div>
        </section>
        <Services />
        <Process />
        <Why />
      </Layout>
    </>
  )
}
