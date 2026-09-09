import { Link } from 'react-router'
import { Fade, WordReveal } from '@/components/anim'
import { notes } from '@/data/notes'

/** Insights teaser — three notes, editorial rows. */
export default function InsightsTeaser() {
  return (
    <section
      className="bg-[var(--bg-secondary)] px-5 py-16 md:px-12 md:py-24"
      aria-labelledby="insights-heading"
    >
      <div className="mx-auto max-w-[1400px]">
        <Fade className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="rail-label text-[var(--text-muted)]">Insights</p>
            <WordReveal
              as="h2"
              text="Ideas worth exploring."
              className="display-sec mt-8 max-w-2xl !normal-case text-[var(--ink)]"
              stagger={0.05}
            />
          </div>
          <Link to="/insights" className="btn-ghost shrink-0">
            All insights <span aria-hidden>→</span>
          </Link>
        </Fade>

        <div className="mt-14 grid gap-5 md:grid-cols-3 md:gap-6">
          {notes.slice(0, 3).map((n, i) => (
            <Fade key={n.title} delay={i * 0.06}>
              <Link
                to={`/insights/${notes[i].slug}`}
                className="group flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-7 transition-colors hover:border-[var(--brand)] md:p-8"
              >
                <span className="accent-text text-[11px] font-bold uppercase tracking-[0.14em]">
                  {n.tag}
                </span>
                <h3 className="mt-4 text-xl font-bold !leading-[1.3] tracking-[-0.01em] text-[var(--ink)] md:text-[1.35rem]">
                  {n.title}
                </h3>
                <p className="mt-3 line-clamp-3 text-sm font-normal !leading-relaxed text-[var(--text-secondary)]">
                  {n.body}
                </p>
                <span className="mt-auto pt-6 text-sm font-semibold text-[var(--brand)]">
                  Read <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  )
}
