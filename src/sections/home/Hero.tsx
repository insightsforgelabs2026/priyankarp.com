import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import HeroBackground from '@/components/HeroBackground'
import SectionTag from '@/components/SectionTag'

/**
 * 01 — HERO. Compact editorial lead on a deep-forest band: section tag,
 * large tight-tracked display headline, short standfirst, CTA. Text-led,
 * generous whitespace, no banner artwork.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <HeroBackground />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="pb-16 pt-28 md:pb-24 md:pt-40">
          <Reveal>
            <SectionTag onDark label="Founder-led digital product design" className="max-w-3xl" />
          </Reveal>
          <Reveal delay={80}>
            <h1 id="hero-heading" className="t-hero mt-7 max-w-5xl">
              We design SaaS products and AI-powered experiences people understand.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-7 max-w-[540px] text-[17px] leading-relaxed text-[var(--on-dark-dim)]">
              PriyankarP.com is a founder-led digital product design company. We help
              businesses build better SaaS products, AI-powered experiences and scalable
              digital systems, working with clients in India and internationally.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-4">
              <Link to="/contact" className="btn-pale">
                Send Enquiry
              </Link>
              <Link to="/work" className="btn-ghost-on-dark">
                See our work
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
