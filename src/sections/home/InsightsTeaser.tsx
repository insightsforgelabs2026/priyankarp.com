import { Link } from 'react-router'
import { Fade } from '@/components/anim'
import { notes } from '@/data/notes'

/** Section 11 — Insights: genuine notes from practice, never content marketing. */
export default function InsightsTeaser() {
  return (
    <section
      className="bg-[var(--bg-secondary)] px-5 py-24 md:px-10 md:py-32"
      aria-labelledby="insights-heading"
    >
      <div className="mx-auto max-w-6xl">
        <Fade className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-[var(--paper-faint)]">Insights</p>
            <h2
              id="insights-heading"
              className="mt-6 max-w-2xl text-4xl font-bold !leading-[1.08] tracking-[-0.015em] text-[var(--ink)] md:text-6xl"
            >
              Notes from <span className="accent-text">practice.</span>
            </h2>
          </div>
          <Link to="/insights" className="btn-ghost shrink-0">
            All insights <span aria-hidden>→</span>
          </Link>
        </Fade>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {notes.slice(0, 3).map((n, i) => (
            <Fade key={n.title} delay={i * 0.08}>
              <article className="flex h-full flex-col rounded-2xl border border-[var(--line)] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--blue-soft)] md:p-8">
                <span className="accent-text text-[11px] font-bold uppercase tracking-[0.1em]">
                  {n.tag}
                </span>
                <h3 className="mt-4 text-xl font-bold !leading-[1.3] tracking-[-0.01em] text-[var(--ink)]">
                  {n.title}
                </h3>
                <p className="mt-3 line-clamp-4 text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
                  {n.body}
                </p>
              </article>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  )
}
