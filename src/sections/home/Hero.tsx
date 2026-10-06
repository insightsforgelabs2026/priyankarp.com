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

        {/* Credibility — verifiable facts only, no logos or invented numbers */}
        <Reveal delay={320}>
          <dl className="grid grid-cols-1 gap-6 border-t border-[var(--on-dark-line)] pb-16 pt-8 sm:grid-cols-3 md:pb-20">
            <div>
              <dt className="t-meta text-[var(--brand-on-dark)]">Experience</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
                20+ years across design and front-end development — 10+ in UX and product design.
              </dd>
            </div>
            <div>
              <dt className="t-meta text-[var(--brand-on-dark)]">Who you work with</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
                The founder, directly — from first conversation to final handoff.
              </dd>
            </div>
            <div>
              <dt className="t-meta text-[var(--brand-on-dark)]">How it ends</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
                Design files, a working frontend, or both — documented for your team.
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
