import { Link } from 'react-router'
import { Fade, WordReveal } from '@/components/anim'
import { DesignToCode } from '@/components/banners'

const stages = [
  { n: '01', t: 'Understand', d: 'Understand the product, users, business goals and constraints.' },
  { n: '02', t: 'Define', d: 'Identify the real problem and decide what matters most.' },
  { n: '03', t: 'Design', d: 'Shape the flows, interface and system around the problem.' },
  { n: '04', t: 'Validate', d: 'Prototype, test and refine before committing to build.' },
  { n: '05', t: 'Ship', d: 'Deliver production-ready design and documentation, with implementation support when included.' },
]

/** Approach — seven stages, cobalt-rail rows. */
export default function ApproachStrip() {
  return (
    <section
      className="bg-[var(--bg-secondary)] px-5 py-16 md:px-12 md:py-24"
      aria-labelledby="approach-heading"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div>
            <Fade>
              <p className="rail-label text-[var(--text-muted)]">Approach</p>
            </Fade>
            <WordReveal
              as="h2"
              text="From uncertainty to clarity."
              className="display-sec mt-8 max-w-3xl !normal-case text-[var(--ink)]"
              stagger={0.05}
            />
          </div>
          <Fade className="flex flex-col items-start gap-8">
            <DesignToCode />
            <Link to="/approach" className="btn-ghost shrink-0">
              See the approach <span aria-hidden>→</span>
            </Link>
          </Fade>
        </div>

        <ol className="mt-12 grid gap-8 md:mt-16 md:grid-cols-5 md:gap-0">
          {stages.map((s, i) => (
            <Fade as="li" key={s.n} delay={i * 0.04} className="md:pr-6">
              <div className="relative border-t-2 border-[var(--border)] pt-5">
                <span
                  aria-hidden
                  className={`absolute -top-[5px] left-0 h-2 w-2 rounded-full ${i === 0 ? 'bg-[var(--brand)]' : 'bg-[var(--border-strong)]'}`}
                />
                <span className="index-num block text-sm font-bold text-[var(--text-muted)]">
                  {s.n}
                </span>
                <h3 className="mt-2 text-lg font-bold !leading-[1.15] tracking-[-0.01em] text-[var(--ink)]">
                  {s.t}
                </h3>
                <p className="mt-2 text-[13px] font-normal !leading-relaxed text-[var(--text-secondary)]">
                  {s.d}
                </p>
              </div>
            </Fade>
          ))}
        </ol>

        <Fade delay={0.1}>
          <p className="mt-8 max-w-3xl text-sm font-normal !leading-relaxed text-[var(--text-secondary)] md:text-base">
            <span aria-hidden className="mr-3 inline-block h-2.5 w-2.5 rounded-full bg-[var(--brand)]" />
            Projects don’t always follow the same sequence. The loop —
            understand, test, refine — repeats inside every stage until the
            answer holds up. Progress is visible weekly.
          </p>
        </Fade>

        {/* in practice — the stages are real, not decorative */}
        <Fade delay={0.15}>
          <div className="mt-10 max-w-3xl rounded-xl border border-[var(--border)] bg-white p-6 md:p-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--brand)]">
              In practice
            </p>
            <p className="mt-3 text-sm font-normal !leading-relaxed text-[var(--text-secondary)]">
              On{' '}
              <Link to="/work/dawnpulse" className="u-link font-semibold text-[var(--ink)]">
                DawnPulse
              </Link>
              , stage 02 killed the dashboard entirely: the real problem wasn’t
              chart configuration, it was that operators never read charts at
              all. The deliverable became a sixty-second written briefing —
              decided in Define, before a single screen was drawn.
            </p>
          </div>
        </Fade>
      </div>
    </section>
  )
}
