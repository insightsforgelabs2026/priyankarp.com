import { useEffect } from 'react'
import { Link, useParams, Navigate } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import { Fade, WordReveal } from '@/components/anim'
import { notes } from '@/data/notes'

/** A single insight — the full piece, set for reading. */
export default function NotePage() {
  const { slug } = useParams()
  const idx = notes.findIndex((n) => n.slug === slug)
  const note = notes[idx]

  useEffect(() => {
    initLenis()
  }, [])

  if (!note) return <Navigate to="/insights" replace />
  const next = notes[(idx + 1) % notes.length]

  return (
    <Layout>
      <article className="bg-[var(--bg-primary)] px-5 pb-20 pt-24 md:px-12 md:pt-32">
        <div className="mx-auto max-w-3xl">
          <Fade>
            <Link
              to="/insights"
              className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)] transition-colors hover:text-[var(--brand)]"
            >
              ← All insights
            </Link>
            <p className="rail-label mt-10 text-[var(--text-muted)]">{note.tag}</p>
          </Fade>
          <WordReveal
            as="h1"
            text={note.title}
            className="display-sec mt-8 !normal-case text-[var(--ink)]"
            stagger={0.05}
          />
          <Fade delay={0.1}>
            <p className="mt-8 border-l-2 border-[var(--brand)] pl-5 text-lg font-medium !leading-relaxed text-[var(--ink)] md:text-xl">
              {note.body.split('. ')[0]}.{' '}
              <span className="text-[var(--text-secondary)]">
                {note.body.split('. ').slice(1).join('. ')}
              </span>
            </p>
          </Fade>

          {note.piece && (
            <Fade delay={0.15} className="mt-12">
              {note.piece.map((p, i) => (
                <p key={i} className="mb-7 text-[17px] font-normal !leading-[1.8] text-[var(--text-secondary)]">
                  {p}
                </p>
              ))}
            </Fade>
          )}

          <Fade delay={0.2}>
            <div className="mt-14 flex flex-col gap-8 border-t border-[var(--border)] pt-10 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Next insight
                </p>
                <Link
                  to={`/insights/${next.slug}`}
                  className="u-link mt-3 inline-block text-xl font-bold text-[var(--ink)]"
                >
                  {next.title} <span aria-hidden className="text-[var(--brand)]">→</span>
                </Link>
              </div>
              <Link to="/contact" className="btn-pill shrink-0 justify-center">
                Discuss your project <span aria-hidden>→</span>
              </Link>
            </div>
          </Fade>
        </div>
      </article>
    </Layout>
  )
}
