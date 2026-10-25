import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'
import MeshBackground from '@/components/MeshBackground'

/**
 * 01 — HERO. Five-second clarity: what the studio does, who it helps, and
 * the two ways to engage — a strategy call or the 2-week UX diagnostic.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <MeshBackground />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="max-w-3xl pb-14 pt-16 md:pb-20 md:pt-24">
          <Reveal>
            <p className="t-meta text-[var(--brand-on-dark)]">Independent Product Design Studio · SaaS · AI</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 id="hero-heading" className="t-hero mt-5">
              Product design for complex SaaS &amp; AI products.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lede mt-6 max-w-xl text-[var(--on-dark-dim)]">
              I help SaaS founders and product teams turn complex workflows into intuitive user
              experiences, scalable design systems, and developer-ready interfaces.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/contact" className="btn">
                <Rollover text="Book a Strategy Call" />
              </Link>
              <Link
                to="/services/ux-diagnostic"
                className="inline-flex items-center gap-2 rounded-[6px] border-[1.5px] border-[var(--on-dark-line)] px-6 py-[0.85rem] text-[0.95rem] font-semibold text-[var(--on-dark)] transition-colors hover:border-[var(--on-dark)]"
              >
                <Rollover text="Request a 2-Week UX Diagnostic" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={260}>
            <p className="t-meta mt-10 text-[var(--on-dark-dim)]">
              Principal-led · Direct collaboration · No account managers
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
