import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'
import MeshBackground from '@/components/MeshBackground'

/**
 * 01 — HERO. Editorial front-page: eyebrow dateline with hairline rules,
 * measured headline, one supporting sentence, a single CTA and the service
 * index. Typographic structure carries the composition — nothing decorative.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <MeshBackground />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="pb-16 pt-16 md:pb-24 md:pt-28">
          <Reveal>
            <p className="t-meta flex items-center gap-4 text-[var(--brand-on-dark)]">
              Independent product design studio
              <span className="h-px flex-1 bg-[var(--on-dark-line)]" aria-hidden="true" />
              <span className="hidden text-[var(--on-dark-dim)] sm:inline">SaaS · Enterprise · AI</span>
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 id="hero-heading" className="t-hero mt-6 max-w-4xl">
              Complex products.
              <br />
              Clearer experiences.
            </h1>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[var(--on-dark-line)] pt-8 md:mt-12 md:grid-cols-12 md:gap-10 md:pt-10">
            <Reveal delay={160} className="md:col-span-6 lg:col-span-5">
              <p className="t-lede max-w-xl text-[var(--on-dark-dim)]">
                I help SaaS, enterprise and AI teams turn complex workflows into intuitive digital products.
              </p>
            </Reveal>
            <Reveal delay={200} className="flex flex-col gap-6 md:col-span-6 lg:col-span-7 lg:pl-10">
              <div className="flex flex-wrap items-center gap-5">
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 rounded-[6px] border-[1.5px] border-[var(--on-dark-line)] px-6 py-[0.85rem] text-[0.95rem] font-semibold text-[var(--on-dark)] transition-colors hover:border-[var(--on-dark)]"
                >
                  <Rollover text="Explore Selected Work" />
                </Link>
                <p className="t-meta text-[var(--on-dark-dim)]">Product Design · AI Product UX · UX Audits</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
