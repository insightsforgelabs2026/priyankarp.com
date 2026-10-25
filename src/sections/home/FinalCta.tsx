import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'

/** FINAL CTA — direct heading, honest next step, single primary action. */
export default function FinalCta() {
  return (
    <section className="bg-[var(--bg-dark)] px-5 py-20 text-[var(--on-dark)] md:px-10 md:py-28" aria-labelledby="final-cta-heading">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
        <Reveal>
          <h2 id="final-cta-heading" className="t-sec max-w-xl">
            Have a product or website that needs work?
          </h2>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
            Share your goals, current challenges, and expected scope. We can discuss whether the project
            is a good fit — and if it isn’t, I’ll say so.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <Link to="/contact" className="btn shrink-0">
            <Rollover text="Book a Strategy Call" /> →
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
