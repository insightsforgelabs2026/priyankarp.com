import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'
import MeshBackground from '@/components/MeshBackground'

/**
 * 01 — HERO. Editorial, type-led: headline, lede and two CTAs —
 * Discuss a Project, Explore Selected Work. The work follows immediately after.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <MeshBackground />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 pb-16 pt-20 md:grid-cols-12 md:pb-24 md:pt-28 lg:min-h-[72vh] lg:items-center">
          <div className="md:col-span-9 lg:col-span-8">
            <Reveal>
              <p className="t-meta text-[var(--brand-on-dark)]">Independent product design studio</p>
            </Reveal>
            <Reveal delay={80}>
              <h1 id="hero-heading" className="t-hero mt-5">
                Complex products.
                <br />
                Clearer experiences.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="t-lede mt-6 max-w-lg text-[var(--on-dark-dim)]">
                I help SaaS, enterprise, and AI teams turn complex workflows into intuitive digital products — from
                product design to development.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link to="/contact" className="btn">
                  <Rollover text="Discuss a Project" /> →
                </Link>
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 rounded-[6px] border-[1.5px] border-[var(--on-dark-line)] px-6 py-[0.85rem] text-[0.95rem] font-semibold text-[var(--on-dark)] transition-colors hover:border-[var(--on-dark)]"
                >
                  <Rollover text="Explore Selected Work" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={260}>
              <p className="t-meta mt-10 text-[var(--on-dark-dim)]">
                Product Design · AI Product UX · Branding · Development
              </p>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  )
}
