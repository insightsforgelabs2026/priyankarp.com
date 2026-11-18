import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import HeroBackground from '@/components/HeroBackground'
import { track } from '@/lib/analytics'

/**
 * 01 — HERO. Portfolio-style banner on a deep-forest band: availability chip,
 * large tight-tracked display headline, info chip row (role, experience,
 * location), CTA pair. Text-led, generous whitespace, no banner artwork.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <HeroBackground />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="pb-20 pt-28 md:pb-28 md:pt-40">
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-[var(--on-dark-line)] px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--brand-on-dark)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-on-dark)]" aria-hidden />
              Available for new projects
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 id="hero-heading" className="t-hero mt-8 max-w-5xl">
              I design complex SaaS products so people understand them.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-7 max-w-[540px] text-[17px] leading-relaxed text-[var(--on-dark-dim)]">
              PriyankarP.com is the independent product design practice of Priyankar P. I help
              businesses build better SaaS products, AI-powered experiences and scalable
              digital systems, working with clients in India and internationally.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <ul className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[var(--on-dark-line)] pt-6 text-[13px] font-semibold tracking-[0.02em] text-[var(--on-dark)]" aria-label="Profile facts">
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
    </section>
  )
}
