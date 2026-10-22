import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

/** CLOSING CTA above the footer — one direct enquiry door. */
export default function FinalCta() {
  return (
    <section className="bg-[var(--bg-dark)] px-5 py-14 text-[var(--on-dark)] md:px-10 md:py-20" aria-labelledby="final-cta-heading">
      <Reveal className="mx-auto flex max-w-[1440px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 id="final-cta-heading" className="t-sec">Got a workflow your users hate? Tell me about it.</h2>
          <p className="mt-4 text-[15px] text-[var(--on-dark-dim)]">I reply within 24 hours.</p>
        </div>
        <Link to="/contact" className="btn shrink-0">
          Send an Enquiry →
        </Link>
      </Reveal>
    </section>
  )
}
