import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'
import HeroBackground from '@/components/HeroBackground'

/**
 * 01 — HERO. One-stop positioning over the animated background: eyebrow,
 * headline, lede and enquiry paths. Text-only per owner's direction.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <HeroBackground />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="max-w-3xl pb-16 pt-32 md:pb-24 md:pt-44">
            <Reveal>
              <p className="t-meta text-[var(--brand-on-dark)]">Independent Product Design Studio · SaaS · AI</p>
            </Reveal>
            <Reveal delay={80}>
              <h1 id="hero-heading" className="t-hero mt-8">
                One design partner.
                <br />
                <span className="text-[var(--on-dark-dim)]">From brand to digital product.</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-7 max-w-md text-[17px] leading-relaxed text-[var(--on-dark-dim)]">
                Brand identity, websites, product UX and AI experiences — designed and built by one
                senior designer, under one roof.
              </p>
            </Reveal>
            <Reveal delay={220}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link to="/contact" className="btn">
                  <Rollover text="Discuss Your Project" />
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
      </div>
    </section>
  )
}
