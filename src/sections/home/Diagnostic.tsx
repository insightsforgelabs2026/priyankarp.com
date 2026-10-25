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
 * 2-WEEK UX DIAGNOSTIC — the productized offer. Lavender feature plate:
 * a distinct composition that breaks the page rhythm, with the deliverables
 * set as an editorial contents list. Defined scope, tailored proposal,
 * no public pricing.
 */
export default function Diagnostic() {
  return (
    <section className="px-5 py-20 md:px-10 md:py-28" aria-labelledby="diagnostic-heading">
      <div className="mx-auto max-w-[1440px]">
        <div className="bg-[var(--lavender)] px-6 py-12 md:px-14 md:py-20">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="md:col-span-6">
              <Reveal>
                <p className="t-meta text-[var(--brand)]">The productized offer</p>
              </Reveal>
              <Reveal delay={60}>
                <h2 id="diagnostic-heading" className="t-sec mt-6 text-[var(--ink)]">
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
                <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  It stands on its own — act on it in-house, or continue with the studio into design work.
                  The commercial proposal is tailored to your product and agreed in writing before anything
                  starts.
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
            <div className="md:col-span-6">
              <ol className="border-t-[1.5px] border-[var(--ink)]">
                {weeks.map((w, i) => (
                  <Reveal as="li" key={w.w} delay={i * 100} className="grid grid-cols-[5.5rem_1fr] gap-5 border-b border-[rgba(20,20,16,0.14)] py-6">
                    <p className="t-meta pt-1 text-[var(--brand)]">{w.w}</p>
                    <div>
                      <h3 className="t-sub text-[var(--ink)]">{w.t}</h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-secondary)]">{w.d}</p>
                    </div>
                  </Reveal>
                ))}
              </ol>
              <Reveal delay={200}>
                <p className="t-meta mt-8 text-[var(--text-muted)]">What you receive</p>
                <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2">
                  {[
                    'Written diagnostic report',
                    'Annotated key-workflow screens',
                    'Severity-ranked findings',
                    'Prioritized recommendations',
                    'Phased improvement roadmap',
                    'Findings walkthrough call',
                  ].map((d, i) => (
                    <li key={d} className="flex gap-3 text-[14.5px] text-[var(--ink)]">
                      <span aria-hidden="true" className="t-meta pt-0.5 text-[var(--brand)]">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
