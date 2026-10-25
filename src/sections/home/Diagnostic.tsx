import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'

const weeks = [
  {
    w: 'Week one',
    t: 'Review the workflows',
    d: 'We agree the three to five core journeys in scope, then I evaluate them against usability, accessibility and consistency standards — as your least patient user, not as a designer admiring the UI.',
  },
  {
    w: 'Week two',
    t: 'Roadmap what to fix first',
    d: 'Findings ranked by impact and effort, turned into a phased improvement roadmap — delivered as a written report with annotated screens and closed out with a walkthrough call.',
  },
]

/**
 * 2-WEEK UX DIAGNOSTIC — the productized offer. Defined scope, tailored
 * commercial proposal, no public pricing.
 */
export default function Diagnostic() {
  return (
    <section className="bg-[var(--surface)] px-5 py-20 md:px-10 md:py-32" aria-labelledby="diagnostic-heading">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Reveal>
            <p className="s-label">The productized offer</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="diagnostic-heading" className="t-sec mt-8 text-[var(--ink)]">
              The 2-Week SaaS UX Diagnostic.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)]">
              A fixed-scope diagnostic of your product’s key workflows — for founders who want a senior
              outside read before investing in a redesign, and product leads who need evidence to settle
              what to fix first.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)]">
              You get a written report with annotated screens, severity-ranked findings, prioritized
              recommendations and a phased roadmap. It stands on its own — act on it in-house, or
              continue with the studio into design work. The commercial proposal is tailored to your
              product and agreed in writing before anything starts.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/contact" className="btn">
                <Rollover text="Request a 2-Week UX Diagnostic" />
              </Link>
              <Link to="/services/ux-diagnostic" className="u-link text-[15px] font-semibold text-[var(--brand)]">
                How it works →
              </Link>
            </div>
          </Reveal>
        </div>
        <div className="md:col-span-7">
          <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {weeks.map((w, i) => (
              <Reveal as="li" key={w.w} delay={i * 100} className="border-t-2 border-[var(--brand)] pt-6">
                <p className="t-meta text-[var(--brand)]">{w.w}</p>
                <h3 className="mt-3 text-xl font-semibold tracking-[-0.01em] text-[var(--ink)]">{w.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">{w.d}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={200}>
            <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-3 border-t border-[var(--border)] pt-8 sm:grid-cols-2">
              {[
                'Written diagnostic report',
                'Annotated key-workflow screens',
                'Severity-ranked findings',
                'Prioritized recommendations',
                'Phased improvement roadmap',
                'Findings walkthrough call',
              ].map((d) => (
                <li key={d} className="flex gap-3 text-[15px] text-[var(--ink)]">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]" />
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
