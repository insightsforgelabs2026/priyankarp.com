import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'
import MeshBackground from '@/components/MeshBackground'

/**
 * 01 — HERO. Editorial hero: eyebrow, headline, business-focused supporting
 * copy, one primary conversion CTA and a secondary case-study path.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden text-[var(--on-dark)]" aria-labelledby="hero-heading">
      <MeshBackground />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="max-w-3xl pb-14 pt-16 md:pb-20 md:pt-24">
          <Reveal>
            <p className="t-meta text-[var(--brand-on-dark)]">Independent product design studio</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 id="hero-heading" className="t-hero mt-5">
              Better experiences for complex digital products.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lede mt-6 max-w-xl text-[var(--on-dark-dim)]">
              We help SaaS and AI teams simplify complex workflows and design digital products that are
              easier to understand and use. Product strategy, UX/UI design, design systems, and website
              design and development — delivered through direct collaboration.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/contact" className="btn">
                <Rollover text="Discuss Your Project" />
              </Link>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-[6px] border-[1.5px] border-[var(--on-dark-line)] px-6 py-[0.85rem] text-[0.95rem] font-semibold text-[var(--on-dark)] transition-colors hover:border-[var(--on-dark)]"
              >
                <Rollover text="Explore Case Studies" />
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
