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
            <p className="sec-marker text-[var(--paper-faint)]">Insights</p>
            <h2
              id="insights-heading"
              className="mt-6 max-w-2xl text-4xl font-extrabold !leading-[1.08] tracking-[-0.02em] text-[var(--ink)] md:text-6xl"
            >
              Notes from <span className="accent-text">practice.</span>
            </h2>
          </div>
          <Link to="/insights" className="btn-ghost shrink-0">
            All insights <span aria-hidden>→</span>
          </Link>
        </Fade>

        <div className="rule-list mt-14 border-b border-[var(--border)]">
          {notes.slice(0, 3).map((n, i) => (
            <Fade key={n.title} delay={i * 0.08}>
              <Link to="/insights" className="row-hover group -mx-3 grid grid-cols-1 gap-3 px-3 py-7 md:grid-cols-12 md:items-baseline md:gap-8 md:py-8">
                <span className="accent-text row-hover-accent text-[11px] font-bold uppercase tracking-[0.1em] md:col-span-2">
                  {n.tag}
                </span>
                <h3 className="text-xl font-extrabold !leading-[1.25] tracking-[-0.01em] text-[var(--ink)] group-hover:text-white md:col-span-4 md:text-2xl">
                  {n.title}
                </h3>
                <p className="row-hover-dim line-clamp-3 text-sm font-normal !leading-relaxed text-[var(--paper-dim)] md:col-span-6">
                  {n.body}
                </p>
              </Link>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  )
}
