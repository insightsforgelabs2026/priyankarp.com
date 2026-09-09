import { Link } from 'react-router'
import { Fade, WordReveal } from '@/components/anim'
import { projects } from '@/data/projects'

/**
 * Rhythm breakers — two sections that deliberately break the grid/row pattern:
 * one giant sentence (typography only), one pure work-imagery band (no copy).
 */

export function GiantStatement() {
  return (
    <section
      className="bg-white px-5 py-28 md:px-12 md:py-44"
    >
      <div className="mx-auto max-w-[1400px]">
        <WordReveal
          as="h2"
          text="Good design is the shortest distance between a complex idea and the person who needs it."
          className="display-page max-w-6xl !normal-case text-[var(--ink)]"
          stagger={0.04}
        />
        <Fade delay={0.2}>
          <p className="rail-label mt-12 text-[var(--text-muted)] md:mt-16">
            The studio’s working definition
          </p>
        </Fade>
      </div>
    </section>
  )
}

export function WorkImagery() {
  return (
    <section className="bg-[var(--bg-inverse)] py-6 md:py-8" aria-label="Work imagery">
      <div className="grid grid-cols-1 gap-6 px-5 md:grid-cols-2 md:gap-8 md:px-12">
        {projects.map((p, i) => (
          <Fade key={p.slug} delay={i * 0.08}>
            <Link
              to={`/work/${p.slug}`}
              className="group block"
              aria-label={`${p.name} — view case study`}
            >
              <div className="overflow-hidden rounded-2xl border border-white/10">
                <img
                  src={`/work/${p.shots[0]}.png`}
                  alt={`${p.name} — ${p.tagline}`}
                  className="w-full transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                  loading="lazy"
                />
              </div>
              <p className="mt-4 flex items-baseline justify-between px-1">
                <span className="text-sm font-bold text-[var(--on-dark)]">{p.name}</span>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--paper-faint)] transition-colors group-hover:text-[var(--lime)]">
                  View case →
                </span>
              </p>
            </Link>
          </Fade>
        ))}
      </div>
    </section>
  )
}
