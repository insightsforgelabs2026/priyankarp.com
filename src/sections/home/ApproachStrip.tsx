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
            <p className="eyebrow text-[var(--paper-faint)]">Our approach</p>
            <h2
              id="approach-heading"
              className="mt-6 max-w-2xl text-4xl font-bold !leading-[1.08] tracking-[-0.015em] text-[var(--ink)] md:text-6xl"
            >
              From uncertainty <span className="accent-text">to clarity.</span>
            </h2>
          </div>
          <Link to="/approach" className="btn-ghost shrink-0">
            See the approach <span aria-hidden>→</span>
          </Link>
        </Fade>

        <ol className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
          {stages.map((s, i) => (
            <Fade as="li" key={s.n} delay={i * 0.05} className="bg-white">
              <div className="flex h-full flex-col gap-10 p-7 transition-colors hover:bg-[var(--bg-secondary)] md:p-8">
                <span className="text-sm font-extrabold text-[var(--paper-faint)]">{s.n}</span>
                <div>
                  <h3 className="text-xl font-bold !leading-[1.3] text-[var(--ink)]">{s.t}</h3>
                  <p className="mt-2 text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
                    {s.d}
                  </p>
                </div>
              </div>
            </Fade>
          ))}
        </ol>

        {/* the loop — what makes it iterative rather than linear */}
        <Fade delay={0.1}>
          <div className="mt-6 flex flex-col items-start gap-4 rounded-2xl border border-[var(--line)] bg-white p-7 sm:flex-row sm:items-center md:p-8">
            <span
              aria-hidden
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--brand-subtle)]"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                <path d="M21 3v6h-6" />
              </svg>
            </span>
            <p className="text-sm font-normal !leading-relaxed text-[var(--paper-dim)] md:text-base">
              <span className="font-bold text-[var(--ink)]">The loop that makes it work:</span>{' '}
              understand → explore → test → refine — repeated inside every
              stage until the answer holds up. Progress is visible weekly, not
              saved for a big reveal.
            </p>
          </div>
        </Fade>
      </div>
    </section>
  )
}
