import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import HeroBackground from '@/components/HeroBackground'
import { track } from '@/lib/analytics'

/**
 * 01 — HERO. Dark forest band, asymmetric split: text column ~62%, a real
 * shipped-product shot ~38%. Headline, one positioning sentence, plain info
 * facts, two CTAs. The DawnPulse screenshot carries a layered soft shadow and
 * a fluid radius, no device frame, no decorative border.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <HeroBackground />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 pb-16 pt-24 md:grid-cols-12 md:items-center md:gap-10 md:pb-28 md:pt-32">
          <div className="md:col-span-7">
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
              <ul className="mt-8 flex flex-col gap-1.5 border-t border-[var(--on-dark-line)] pt-5 text-[13px] font-semibold tracking-[0.02em] text-[var(--on-dark)] md:flex-row md:flex-wrap md:items-center md:gap-x-8 md:gap-y-3" aria-label="Profile facts">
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
          <div className="md:col-span-5">
            <Reveal delay={240}>
              <Link
                to="/work/dawnpulse"
                className="group block"
                aria-label="DawnPulse case study"
                onClick={() => track('Portfolio', { project: 'dawnpulse', where: 'hero' })}
              >
                <div className="shot shot-hover md:translate-y-6">
                  <img
                    src="/work/dawnpulse-1.webp"
                    alt="DawnPulse, a client SaaS product I designed"
                    width={1920}
                    height={1080}
                    loading="eager"
                    fetchPriority="high"
                    className="aspect-[16/9] w-full object-cover object-top img-fade"
                  />
                </div>
                <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--on-dark-dim)] md:mt-8">
                  DawnPulse, a client SaaS product. <span className="text-[var(--brand-on-dark)]">Read case study</span>
                </p>
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
