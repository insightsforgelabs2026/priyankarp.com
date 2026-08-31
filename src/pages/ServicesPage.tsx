import { useEffect } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import Services from '@/sections/Services'
import Engagement from '@/sections/Engagement'
import { Fade } from '@/components/anim'

export default function ServicesPage() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <Layout>
      <section className="bg-[var(--navy)] px-5 pb-20 pt-20 md:px-10 md:pb-24 md:pt-28">
        <div className="mx-auto max-w-6xl">
          <Fade>
            <p className="eyebrow accent-text">Services</p>
            <h1 className="mt-6 max-w-4xl text-5xl font-bold leading-[1.08] tracking-[-0.015em] text-white md:text-7xl">
              Everything a serious product needs,{' '}
              <span className="accent-text">from one designer.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base font-normal leading-relaxed text-[var(--paper-dim)] md:text-lg">
              Website design, UX, product design, design systems and design
              engineering — delivered personally, end to end, with
              implementation in mind.
            </p>
            <div className="mt-10">
              <Link to="/contact" className="btn-pill">
                Start a Project <span aria-hidden>→</span>
              </Link>
            </div>
          </Fade>
        </div>
      </section>
      <Services />
      <Engagement />
    </Layout>
  )
}
