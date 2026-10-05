import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'

/** CLOSING CTA. One direct invitation on navy — the second door to a conversation. */
export default function ClosingCta() {
  return (
    <section className="bg-[var(--bg-dark)] px-5 py-20 text-[var(--on-dark)] md:px-10 md:py-28" aria-labelledby="closing-heading">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-end gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-8">
          <h2 id="closing-heading" className="t-sec max-w-xl">
            Have a product that’s harder to use than it should be?
          </h2>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
            Tell me what you’re building and where it’s stuck. You’ll get an honest read on whether I can help —
            and what working together would look like.
          </p>
        </Reveal>
        <Reveal delay={120} className="md:col-span-4 md:text-right">
          <Link to="/contact" className="btn">
            <Rollover text="Discuss a Project" /> →
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
