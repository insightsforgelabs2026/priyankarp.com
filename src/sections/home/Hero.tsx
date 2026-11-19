import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import HeroBackground from '@/components/HeroBackground'
import { track } from '@/lib/analytics'

/**
 * 01 — HERO. Dark forest band, typographic-led: headline, one positioning
 * sentence, plain info facts, two CTAs. No banner artwork.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <HeroBackground />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="pb-16 pt-24 md:pb-28 md:pt-32">
          <div className="max-w-4xl">
            <Reveal>
              <p className="t-meta text-[var(--brand-on-dark)]">
                Independent product designer
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 id="hero-heading" className="t-hero mt-5 max-w-4xl">
                I design complex SaaS products so people understand them.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--on-dark-dim)]">
                I work with SaaS, enterprise and AI teams to turn complicated workflows into products people can use without a manual.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <ul className="mt-8 flex flex-col gap-1.5 text-[13px] font-semibold tracking-[0.02em] text-[var(--on-dark)] md:flex-row md:flex-wrap md:items-center md:gap-x-8 md:gap-y-3" aria-label="Profile facts">
                <li>18+ years of experience</li>
                <li>Two live products designed and shipped</li>
                <li>India, working worldwide</li>
              </ul>
            </Reveal>
            <Reveal delay={320}>
              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-4">
                <Link to="/contact" className="btn-pale" onClick={() => track('CTA', { type: 'primary', location: 'hero' })}>
                  Start a project
                </Link>
                <Link to="/work" className="btn-ghost-on-dark" onClick={() => track('CTA', { type: 'secondary', location: 'hero' })}>
                  Explore selected work
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
