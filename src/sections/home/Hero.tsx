import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'
import HeroBackground from '@/components/HeroBackground'
import BannerAccent from '@/components/BannerAccent'

/**
 * 01 — HERO. Core positioning over the quiet animated background: eyebrow,
 * headline, lede and the two enquiry paths. Text-only per owner's direction.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <HeroBackground />
      <BannerAccent variant="home" />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="max-w-3xl pb-16 pt-32 md:pb-24 md:pt-44">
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
              I help SaaS, enterprise, and AI product teams simplify complex workflows and turn them
              into clear, usable digital products.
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
    </section>
  )
}
