import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'
import HeroBackground from '@/components/HeroBackground'

/**
 * 01 — HERO. Dark masthead over the animated background: eyebrow, two-tone
 * headline, lede and enquiry paths. One fact bar along the bottom edge —
 * verifiable facts only.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <HeroBackground />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="pb-12 pt-14 md:pb-16 md:pt-20">
          <Reveal>
            <p className="t-meta text-[var(--brand-on-dark)]">Independent Product Design Studio · SaaS · AI</p>
          </Reveal>
          <div className="mt-8 md:mt-12">
            <div className="md:max-w-3xl">
              <Reveal delay={80}>
                <h1 id="hero-heading" className="t-hero">
                  Complex products.
                  <br />
                  <span className="text-[var(--on-dark-dim)]">Clearer experiences.</span>
                </h1>
              </Reveal>
              <Reveal delay={160}>
                <p className="mt-7 max-w-2xl text-[17px] leading-relaxed text-[var(--on-dark-dim)]">
                  I help SaaS, enterprise, and AI product teams simplify complex workflows and build
                  usable digital products.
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
          </div>
        </div>
      </div>
    </section>
  )
}
