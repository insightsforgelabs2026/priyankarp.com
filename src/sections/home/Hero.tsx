import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'
import MeshBackground from '@/components/MeshBackground'

/**
 * 01 — HERO. Editorial masthead: oversized serif headline across the full
 * measure, a rule separating it from the supporting column, and the two
 * engagement paths. Five-second clarity, deliberately art-directed.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <MeshBackground />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="pb-16 pt-20 md:pb-24 md:pt-28">
          <Reveal>
            <div className="flex items-baseline justify-between gap-6 border-b border-[var(--on-dark-line)] pb-5">
              <p className="t-meta text-[var(--brand-on-dark)]">Independent Product Design Studio · SaaS · AI</p>
              <p className="t-meta hidden text-[var(--on-dark-dim)] md:block">Priyankar P — Principal designer</p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h1 id="hero-heading" className="t-hero mt-10 max-w-5xl md:mt-14">
              Product design for complex SaaS &amp; AI products.
            </h1>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-8 md:mt-14 md:grid-cols-12 md:items-end">
            <Reveal delay={160} className="md:col-span-5">
              <p className="t-lede max-w-md text-[var(--on-dark-dim)]">
                For SaaS founders and product teams: I review the workflows users struggle with,
                redesign them, and hand your engineers interfaces they can build directly.
              </p>
              <p className="t-meta mt-6 text-[var(--on-dark-dim)]">
                Principal-led · Direct collaboration · No account managers
              </p>
            </Reveal>
            <Reveal delay={220} className="md:col-span-7">
              <div className="flex flex-wrap items-center gap-4 md:justify-end">
                <Link to="/contact" className="btn">
                  <Rollover text="Book a Strategy Call" />
                </Link>
                <Link
                  to="/services/ux-diagnostic"
                  className="inline-flex items-center gap-2 border-[1.5px] border-[var(--on-dark-line)] px-7 py-[0.9rem] text-[0.95rem] font-semibold text-[var(--on-dark)] transition-colors hover:border-[var(--on-dark)]"
                >
                  <Rollover text="Request a 2-Week UX Diagnostic" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
