import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'

/** FINAL CTA — a typographic full-stop: oversized headline question, one action. */
export default function FinalCta() {
  return (
    <section className="bg-[var(--bg-dark)] px-5 py-24 text-[var(--on-dark)] md:px-10 md:py-36" aria-labelledby="final-cta-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="t-meta text-[var(--brand-on-dark)]">Next step</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="final-cta-heading" className="t-page mt-8 max-w-4xl">
            Tell me what your product gets wrong today.
          </h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[var(--on-dark-line)] pt-10 md:grid-cols-12 md:items-end">
          <Reveal delay={120} className="md:col-span-7">
            <p className="max-w-lg text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
              Share your goals, current challenges, and expected scope. We can discuss whether the project
              is a good fit — and if it isn’t, I’ll say so.
            </p>
          </Reveal>
          <Reveal delay={180} className="md:col-span-5">
            <div className="md:flex md:justify-end">
              <Link to="/contact" className="btn shrink-0">
                <Rollover text="Book a Strategy Call" /> →
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
