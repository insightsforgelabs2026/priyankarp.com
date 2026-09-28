import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

/** 09 — FINAL CTA. */
export default function FinalCta() {
  return (
    <section className="bg-[var(--bg-dark)] px-5 py-20 text-[var(--on-dark)] md:px-10 md:py-28" aria-labelledby="cta-heading">
      <Reveal className="mx-auto max-w-[1440px]">
        <h2 id="cta-heading" className="t-sec max-w-2xl md:text-[clamp(1.875rem,3vw,2.75rem)]">
          Have a product problem?
        </h2>
        <p className="t-lede mt-5 max-w-xl text-[var(--on-dark-dim)]">
          Let’s understand what’s getting in the way and figure out what to do next.
        </p>
        <Link to="/contact" className="btn mt-8">
          Start a Project
        </Link>
      </Reveal>
    </section>
  )
}
