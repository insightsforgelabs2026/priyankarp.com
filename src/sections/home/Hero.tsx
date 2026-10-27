import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'
import HeroBackground from '@/components/HeroBackground'

/**
 * 01 — HERO. Dark masthead over the animated background: eyebrow, two-tone
 * headline, lede and enquiry paths on the left; a composed product visual
 * (a real DawnPulse interface on a CSS device plate, with restrained ambient
 * light) on the right. Fact bar along the bottom edge — verifiable facts only.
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
          <div className="mt-8 grid grid-cols-1 items-center gap-12 md:mt-12 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-6">
              <Reveal delay={80}>
                <h1 id="hero-heading" className="t-hero">
                  Complex products.
                  <br />
                  <span className="text-[var(--on-dark-dim)]">Clearer experiences.</span>
                </h1>
              </Reveal>
              <Reveal delay={160}>
                <p className="mt-7 max-w-md text-[17px] leading-relaxed text-[var(--on-dark-dim)]">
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
            <Reveal delay={180} className="md:col-span-6">
              <div className="relative">
                {/* restrained ambient light behind the plate — separates it from the background */}
                <div
                  className="pointer-events-none absolute -inset-10 rounded-full"
                  aria-hidden
                  style={{ background: 'radial-gradient(closest-side, rgba(23,23,232,0.28), transparent)' }}
                />
                <div className="frame-dark frame relative p-2 md:p-2.5">
                  <img
                    src="/hero-dashboard.webp"
                    alt="Dashboard concept — analytics interface with AI insights and design system panels"
                    width={1290}
                    height={1057}
                    loading="eager"
                    className="aspect-[1290/1057] w-full object-cover"
                  />
                </div>
                <p className="t-meta mt-4 text-[var(--on-dark-dim)]">Product visual — dashboard concept</p>
              </div>
            </Reveal>
          </div>
          <Reveal delay={260}>
            <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-[var(--on-dark-line)] pt-8 md:mt-16">
              {[
                ['20+', 'Years of experience'],
                ['01', 'Senior designer on every project'],
                ['Global', 'Remote-first, worldwide'],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="order-2 t-meta mt-2 text-[var(--on-dark-dim)]">{l}</dt>
                  <dd className="order-1 text-[1.75rem] font-bold tracking-[-0.02em] md:text-[2.25rem]">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={300}>
            <p className="t-meta mt-10 flex items-center justify-between text-[var(--on-dark-dim)]">
              <span>Featured work — DawnPulse / Framework First</span>
              <span className="hidden md:block">Scroll to explore ↓</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
