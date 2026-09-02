import { Link } from 'react-router'
import { Fade, WordReveal } from '@/components/anim'
import { notes } from '@/data/notes'

/** Insights teaser — three notes, editorial rows. */
export default function InsightsTeaser() {
  return (
    <section
      className="bg-[var(--bg-secondary)] px-5 py-24 md:px-12 md:py-36"
      aria-labelledby="insights-heading"
    >
      <div className="mx-auto max-w-[1400px]">
        <Fade className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="rail-label text-[var(--text-muted)]">Insights</p>
            <WordReveal
              as="h2"
              text="Notes from practice."
              className="display-sec mt-8 max-w-2xl !normal-case text-[var(--ink)]"
              stagger={0.05}
            />
          </div>
          <Link to="/insights" className="btn-ghost shrink-0">
            All insights <span aria-hidden>→</span>
          </Link>
        </Fade>

        <div className="mt-14 border-b border-[var(--border)]">
          {notes.slice(0, 3).map((n, i) => (
            <Fade key={n.title} delay={i * 0.06}>
              <Link to="/insights" className="ed-row group grid grid-cols-1 gap-3 py-7 pl-5 md:grid-cols-12 md:items-baseline md:gap-8 md:py-8">
                <span className="accent-text text-[11px] font-bold uppercase tracking-[0.1em] md:col-span-2">
                  {n.tag}
                </span>
                <h3 className="text-xl font-extrabold !leading-[1.25] tracking-[-0.01em] text-[var(--ink)] md:col-span-4 md:text-2xl">
                  {n.title}
                </h3>
                <p className="line-clamp-3 text-sm font-normal !leading-relaxed text-[var(--paper-dim)] md:col-span-6">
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
