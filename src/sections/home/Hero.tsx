import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import HeroBackground from '@/components/HeroBackground'
import { track } from '@/lib/analytics'

/**
 * 01 — HERO. Portfolio-style banner on a deep-forest band: large tight-tracked
 * display headline, one supporting sentence, info chip row (role, experience,
 * location), CTA pair. Restrained, editorial, no banner artwork.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <HeroBackground />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="pb-14 pt-24 md:pb-20 md:pt-32">
          <div className="max-w-4xl">
            <Reveal>
              <h1 id="hero-heading" className="t-hero max-w-5xl">
                I design complex SaaS products so people understand them.
              </h1>
            </Reveal>
            <Reveal delay={80}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--on-dark-dim)]">
                SaaS, enterprise and AI products that users find hard to understand, redesigned by one senior designer, start to finish.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <ul className="mt-6 flex flex-col gap-1.5 border-t border-[var(--on-dark-line)] pt-5 text-[13px] font-semibold tracking-[0.02em] text-[var(--on-dark)] md:flex-row md:flex-wrap md:items-center md:gap-x-8 md:gap-y-3" aria-label="Profile facts">
                <li>Independent Product Designer</li>
                <li>18+ years of experience</li>
                <li>India, working worldwide</li>
              </ul>
            </Reveal>
            <Reveal delay={240}>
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
