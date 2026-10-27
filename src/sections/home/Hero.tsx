import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'
import MeshBackground from '@/components/MeshBackground'

/**
 * 01 — HERO. Dark typographic masthead: eyebrow, two-tone headline,
 * lede, enquiry paths, and a fact bar along the bottom edge.
 * Only verifiable facts are shown. No imagery.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <MeshBackground />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="pb-14 pt-16 md:pb-20 md:pt-28">
          <Reveal>
            <p className="t-meta text-[var(--brand-on-dark)]">Independent Product Design Studio · SaaS · AI</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 id="hero-heading" className="t-hero mt-8 max-w-4xl md:mt-12">
              Complex products.
              <br />
              <span className="text-[var(--on-dark-dim)]">Clearer experiences.</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-[var(--on-dark-dim)]">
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
          <Reveal delay={260}>
            <dl className="mt-16 grid grid-cols-3 gap-6 border-t border-[var(--on-dark-line)] pt-8 md:mt-24">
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
