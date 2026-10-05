import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import { Rollover } from '@/components/Rollover'

/** 09 — FINAL CTA. The page ends where the site began: the product problem. */
export default function FinalCta() {
  return (
    <section className="px-5 py-20 md:px-10 md:py-32" aria-labelledby="final-cta-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label">Get started</p>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-10 border border-[var(--border)] bg-[var(--surface)] p-8 md:grid-cols-12 md:p-12">
          <div className="md:col-span-7">
            <Reveal delay={60}>
              <h2 id="final-cta-heading" className="t-sec text-[var(--ink)]">
                Have a product problem?
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
                Describe what isn’t working. You’ll get an honest read on fit within one working day — and if it
                fits, a written scope with deliverables, timeline and commercials before anything starts.
              </p>
            </Reveal>
          </div>
          <div className="flex flex-col justify-end gap-5 md:col-span-5">
            <Reveal delay={160}>
              <Link to="/contact" className="btn w-full justify-center md:w-auto">
                <Rollover text="Discuss a Project" /> →
              </Link>
            </Reveal>
            <Reveal delay={200}>
              <Link
                to="/services/ux-design-audit"
                className="u-link text-sm font-bold text-[var(--brand)]"
              >
                Request a Product Audit →
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
