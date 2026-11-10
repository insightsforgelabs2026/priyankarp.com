import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'

/**
 * MID-PAGE CTA — a conversion moment after proof sections (competitor
 * pattern: every proof block is followed by a way to act). Typographic,
 * brand cobalt band; primary action plus the low-friction diagnostic entry.
 */
export default function MidCta({
  heading,
  sub,
}: {
  heading: string
  sub?: string
}) {
  return (
    <section className="bg-[var(--brand)] px-5 py-12 text-white md:px-10 md:py-16" aria-label="Next step">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <Reveal>
          <h2 className="t-sub max-w-xl text-white">{heading}</h2>
          {sub && <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-white/80">{sub}</p>}
        </Reveal>
        <Reveal delay={80}>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link to="/contact" className="btn btn-inverse">
              <Rollover text="Start the conversation" />
            </Link>
            <Link to="/services/ux-diagnostic" className="u-link inline-flex items-center gap-2 text-[0.95rem] font-semibold text-white">
              Or start with a 2-week diagnostic →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
