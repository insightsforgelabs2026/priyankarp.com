import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'

/**
 * Shared closing band — every key page ends with a direct, honest enquiry
 * door. Navy field, one message, one action.
 */
export default function ClosingBand() {
  return (
    <section className="bg-[var(--bg-dark)] px-5 py-16 text-[var(--on-dark)] md:px-10 md:py-24" aria-labelledby="closing-band-heading">
      <Reveal className="mx-auto flex max-w-[1440px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 id="closing-band-heading" className="t-sec">
            Have a product that's harder to use than it should be?
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
            Tell me what you're building and where it's stuck. You'll get an honest read on whether I can
            help — and what working together would look like.
          </p>
        </div>
        <Link to="/contact" className="btn shrink-0">
          <Rollover text="Discuss a Project" /> →
        </Link>
      </Reveal>
    </section>
  )
}
