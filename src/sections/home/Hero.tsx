import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'
import HeroBackground from '@/components/HeroBackground'
import HeroVisual from '@/components/HeroVisual'
import Untangling from '@/components/Untangling'

/**
 * 01 — HERO. Editorial split: positioning + enquiry paths on the left,
 * an original abstract product-design composition on the right.
 * The Untangling sits behind as the signature backdrop.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <HeroBackground />
      <Untangling />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 pb-16 pt-32 md:pb-24 md:pt-44 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="t-meta text-[var(--brand-on-dark)]">Independent Product Design Studio · SaaS · AI</p>
            </Reveal>
            <Reveal delay={80}>
              <h1 id="hero-heading" className="t-hero mt-7">
                Complex products.
                <br />
                <span className="text-[#c3c7d9]">Clearer experiences.</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-7 max-w-[540px] text-[17px] leading-relaxed text-[var(--on-dark-dim)]">
                I help SaaS companies, enterprise teams, and AI startups turn complex workflows
                into clear, usable digital products.
              </p>
            </Reveal>
            <Reveal delay={220}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link to="/contact" className="btn">
                  <Rollover text="Discuss a Project" />
                </Link>
                <Link
                  to="/services"
                  className="u-link inline-flex items-center gap-2 text-[0.95rem] font-semibold text-[var(--on-dark)]"
                >
                  Explore Services →
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal delay={260} className="lg:col-span-5">
            <HeroVisual />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
