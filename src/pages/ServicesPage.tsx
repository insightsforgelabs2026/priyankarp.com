import { useEffect } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import CoreServices from '@/sections/CoreServices'
import UxAi from '@/sections/UxAi'
import Industries from '@/sections/Industries'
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
            <p className="eyebrow text-[var(--paper-faint)]">Services</p>
            <h1 className="mt-6 max-w-4xl text-5xl font-bold leading-[1.08] tracking-[-0.015em] text-[var(--ink)] md:text-7xl">
              UX design first.{' '}
              <span className="accent-text">Everything else follows.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base font-normal leading-relaxed text-[var(--paper-dim)] md:text-lg">
              User experience is the core discipline — research, structure and
              flows — delivered through UI design, websites, digital products,
              design systems and design engineering. Every engagement is
              personal, from first workshop to shipped product.
            </p>
            <div className="mt-10">
              <Link to="/contact" className="btn-pill">
                Start a Project <span aria-hidden>→</span>
              </Link>
            </div>
          </Fade>
        </div>
      </section>
      <CoreServices />
      <UxAi />
      <Industries />
      <Engagement />
    </Layout>
  )
}
