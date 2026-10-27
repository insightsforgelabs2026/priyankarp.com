import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'
import MeshBackground from '@/components/MeshBackground'

/**
 * 01 — HERO. Dark masthead with a real product visual: headline and
 * enquiry paths on the left, the interface plate on the right, and a
 * fact bar along the bottom edge. Only verifiable facts are shown.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <MeshBackground />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="pb-14 pt-16 md:pb-20 md:pt-24">
          <Reveal>
            <p className="t-meta text-[var(--brand-on-dark)]">Independent Product Design Studio · SaaS · AI</p>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 items-center gap-12 md:mt-12 md:grid-cols-12">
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
                  For SaaS founders and product teams: I review the workflows users struggle with,
                  redesign them, and hand your engineers interfaces they can build directly.
                </p>
              </Reveal>
              <Reveal delay={220}>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <Link to="/contact" className="btn">
                    <Rollover text="Book a Strategy Call" />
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
              <img
                src="/hero-visual.png"
                alt="A product dashboard interface with AI insights and design system panels"
                width={765}
                height={630}
                loading="eager"
                className="w-full"
              />
            </Reveal>
          </div>
          <Reveal delay={260}>
            <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-[var(--on-dark-line)] pt-8 md:mt-20">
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
