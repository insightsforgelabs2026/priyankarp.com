import { Link } from 'react-router'
import { Fade } from '@/components/anim'

const stages = [
  { n: '01', t: 'Discover', d: 'Understand users, business goals, product context and constraints.' },
  { n: '02', t: 'Define', d: 'Identify problems, opportunities, journeys and priorities.' },
  { n: '03', t: 'Explore', d: 'Create information architecture, user flows, concepts and wireframes.' },
  { n: '04', t: 'Design', d: 'Create interaction, UI, prototypes and systems.' },
  { n: '05', t: 'Validate', d: 'Test assumptions, usability and design decisions.' },
  { n: '06', t: 'Deliver', d: 'Prepare scalable, production-ready design and handoff.' },
]

/**
 * Section 06 — Approach. Six stages, framed as iterative:
 * the loop (understand → explore → test → refine) is called out explicitly
 * so the process reads as a cycle, not a conveyor belt.
 */
export default function ApproachStrip() {
  return (
    <section
      className="bg-[var(--bg-secondary)] px-5 py-24 md:px-10 md:py-32"
      aria-labelledby="approach-heading"
    >
      <div className="mx-auto max-w-6xl">
        <Fade className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="sec-marker text-[var(--paper-faint)]">Our approach</p>
            <h2
              id="approach-heading"
              className="mt-6 max-w-2xl text-4xl font-extrabold !leading-[1.08] tracking-[-0.02em] text-[var(--ink)] md:text-6xl"
            >
              From uncertainty <span className="accent-text">to clarity.</span>
            </h2>
          </div>
          <Link to="/approach" className="btn-ghost shrink-0">
            See the approach <span aria-hidden>→</span>
          </Link>
        </Fade>

        <ol className="rule-list mt-14 border-b border-[var(--border)]">
          {stages.map((s, i) => (
            <Fade as="li" key={s.n} delay={i * 0.05}>
              <div className="flex flex-col gap-2 py-6 md:flex-row md:items-baseline md:gap-10 md:py-7">
                <span className="index-num w-12 shrink-0 text-2xl text-[var(--paper-faint)] md:text-3xl">
                  {s.n}
                </span>
                <h3 className="w-44 shrink-0 text-xl font-extrabold !leading-[1.25] tracking-[-0.01em] text-[var(--ink)] md:text-2xl">
                  {s.t}
                </h3>
                <p className="max-w-xl text-sm font-normal !leading-relaxed text-[var(--paper-dim)] md:text-[15px]">
                  {s.d}
                </p>
              </div>
            </Fade>
          ))}
        </ol>

        {/* the loop — what makes it iterative rather than linear */}
        <Fade delay={0.1}>
          <p className="mt-8 max-w-3xl text-sm font-normal !leading-relaxed text-[var(--paper-dim)] md:text-base">
            <span aria-hidden className="mr-3 inline-block h-2.5 w-2.5 bg-[var(--blue)]" />
            <span className="font-bold text-[var(--ink)]">The loop that makes it work:</span>{' '}
            understand → explore → test → refine — repeated inside every
            stage until the answer holds up. Progress is visible weekly, not
            saved for a big reveal.
          </p>
        </Fade>
      </div>
    </section>
  )
}
