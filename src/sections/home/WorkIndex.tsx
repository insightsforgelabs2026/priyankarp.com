import { Link } from 'react-router'
import { Fade } from '@/components/anim'
import { projects } from '@/data/projects'

/**
 * Selected work index — full-width editorial rows with oversized numerals.
 * Sits after the problem statement, so the homepage rhythm reads:
 * hero → problem → proof → services (brief §53).
 */
export default function WorkIndex() {
  return (
    <section className="bg-[var(--bg-primary)] px-5 py-16 md:px-12 md:py-24" aria-labelledby="workindex-heading">
      <div className="mx-auto max-w-[1400px]">
        <Fade>
          <div className="flex items-baseline justify-between border-b border-[var(--border-strong)] pb-4">
            <p className="rail-label text-[var(--text-secondary)]" id="workindex-heading">
              Selected work
            </p>
            <Link
              to="/work"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)] transition-colors hover:text-[var(--brand)]"
            >
              All work →
            </Link>
          </div>
        </Fade>
        <ul>
          {projects.map((p, i) => (
            <Fade as="li" key={p.slug} delay={i * 0.05}>
              <Link
                to={`/work/${p.slug}`}
                className="ed-row group flex items-baseline gap-6 py-6 md:gap-12 md:py-7"
              >
                <span className="index-num text-3xl text-[var(--ink)] md:text-5xl">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex-1">
                  <span className="block text-2xl font-bold tracking-[-0.02em] text-[var(--ink)] md:text-4xl" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
                    {p.name}
                  </span>
                  <span className="mt-2 block text-sm font-medium text-[var(--text-secondary)]">
                    {p.category}
                  </span>
                </span>
                <span className="hidden max-w-[240px] text-sm font-medium !leading-snug text-[var(--text-muted)] lg:block">
                  {p.tagline}
                </span>
                <span
                  aria-hidden
                  className="text-2xl font-bold text-[var(--ink)] transition-colors group-hover:text-[var(--brand)] md:text-3xl"
                >
                  →
                </span>
              </Link>
            </Fade>
          ))}
        </ul>
        <Fade delay={0.12} className="mt-10 border-t border-[var(--border)] pt-8">
          <p className="max-w-xl text-sm font-normal !leading-relaxed text-[var(--text-muted)]">
            Two engagements, published in full. The next case study could be
            yours —{' '}
            <Link to="/contact" className="u-link font-semibold text-[var(--brand)]">
              tell us what you’re building
            </Link>
            .
          </p>
        </Fade>
      </div>
    </section>
  )
}
