import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'
import HeroBackground from '@/components/HeroBackground'
import HeroVisual from '@/components/HeroVisual'

/**
 * 01 — HERO. Eyebrow, headline, lede and enquiry paths on the left; a
 * code-built product-interface composition (SaaS dashboard + AI insight
 * panel) on the right, demonstrating the studio's craft without imagery.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <HeroBackground />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 items-center gap-14 pb-20 pt-32 md:grid-cols-12 md:gap-10 md:pb-28 md:pt-44">
          <div className="md:col-span-6">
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
                I help SaaS, enterprise, and AI teams turn complex workflows into clear, usable
                digital products.
              </p>
            </Reveal>
            <Reveal delay={220}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link to="/contact" className="btn">
                  <Rollover text="Start a Project" />
                </Link>
                <Link
                  to="/work"
                  className="u-link inline-flex items-center gap-2 text-[0.95rem] font-semibold text-[var(--on-dark)]"
                >
                  View Selected Work →
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={180} className="md:col-span-6">
            <HeroVisual />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
