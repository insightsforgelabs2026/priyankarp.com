import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'
import HeroBackdrop from '@/components/HeroBackdrop'

/**
 * 01 — HERO. Centered over the planet-arc backdrop: rotating capability
 * chips, a large two-line headline with a brand-accent phrase, one
 * supporting sentence and one CTA. The results section below carries proof.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <HeroBackdrop />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mx-auto max-w-4xl pb-40 pt-24 text-center md:pb-56 md:pt-32">
          <Reveal>
            <p className="t-meta inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[var(--brand-on-dark)]">
              <span className="rounded-full border border-[var(--on-dark-line)] px-3 py-1">Product Strategy</span>
              <span className="rounded-full border border-[var(--on-dark-line)] px-3 py-1">UI/UX Design</span>
              <span className="rounded-full border border-[var(--on-dark-line)] px-3 py-1">Front-End Engineering</span>
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 id="hero-heading" className="t-hero mt-8">
              Complex products.
              <br />
              <span className="text-[var(--brand-on-dark)]">Clearer experiences.</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lede mx-auto mt-6 max-w-2xl text-[var(--on-dark-dim)]">
              I design websites and digital products for SaaS, enterprise and AI teams — turning complex
              workflows into experiences users understand and businesses can ship.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-[6px] border-[1.5px] border-[var(--on-dark-line)] px-6 py-[0.85rem] text-[0.95rem] font-semibold text-[var(--on-dark)] transition-colors hover:border-[var(--on-dark)]"
              >
                <Rollover text="Explore Our Work" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={260}>
            <p className="t-meta mt-10 text-[var(--on-dark-dim)]">Website Design · Product Design</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
