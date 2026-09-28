import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

/** 09 — FINAL CTA. */
export default function FinalCta() {
  return (
    <section className="bg-[var(--bg-dark)] px-5 py-20 text-[var(--on-dark)] md:px-10 md:py-28" aria-labelledby="cta-heading">
      <Reveal className="mx-auto max-w-[1440px]">
        <h2 id="cta-heading" className="t-sec max-w-2xl md:text-[clamp(1.875rem,3vw,2.75rem)]">
          Have a complex product problem? Let’s talk.
        </h2>
        <Link to="/contact" className="btn mt-8">
          Start a Project
        </Link>
      </Reveal>
    </section>
  )
}
