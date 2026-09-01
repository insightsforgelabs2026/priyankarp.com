import { Link } from 'react-router'
import { Fade } from '@/components/anim'
import { projects } from '@/data/projects'

/**
 * Section 04 — Selected Work. Editorial project presentations:
 * large visuals, problem-led framing, no thumbnail grid.
 */
export default function SelectedWork() {
  return (
    <section
      className="bg-[var(--bg-secondary)] px-5 py-24 md:px-10 md:py-32"
      aria-labelledby="selected-work-heading"
    >
      <div className="mx-auto max-w-6xl">
        <Fade>
          <p className="sec-marker text-[var(--paper-faint)]">Selected work</p>
          <h2
            id="selected-work-heading"
            className="mt-6 max-w-3xl text-4xl font-extrabold !leading-[1.08] tracking-[-0.02em] text-[var(--ink)] md:text-6xl"
          >
            Different problems. <span className="accent-text">One approach.</span>
          </h2>
          <p className="mt-5 max-w-xl text-base font-normal !leading-relaxed text-[var(--paper-dim)]">
            Understand deeply, simplify intelligently, design deliberately.
          </p>
        </Fade>

        <div className="mt-16 space-y-20 md:space-y-28">
          {projects.map((p, i) => (
            <Fade key={p.slug}>
              <article className="grid grid-cols-1 gap-10 border-t border-[var(--border-strong)] pt-10 lg:grid-cols-12 lg:gap-14 lg:pt-12">
                {/* index numeral — oversized, structural */}
                <div className="hidden lg:col-span-1 lg:block" aria-hidden>
                  <span className="index-num text-6xl text-[var(--ink)] xl:text-7xl">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                {/* text */}
                <div className={`lg:col-span-4 ${i % 2 === 1 ? 'lg:order-3' : ''}`}>
                  <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--paper-dim)]">
                    {p.category}
                  </span>
                  <h3 className="mt-4 text-3xl font-extrabold !leading-[1.08] tracking-[-0.02em] text-[var(--ink)] md:text-4xl">
                    {p.name}
                  </h3>
                  <p className="mt-4 max-w-md text-lg font-medium !leading-relaxed text-[var(--ink)]">
                    {p.result}
                  </p>
                  <p className="mt-3 max-w-md text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
                    {p.tagline}
                  </p>
                  <p className="mt-6 text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--paper-faint)]">
                    {p.scope.join('  ·  ')}
                  </p>
                  <Link to={`/work/${p.slug}`} className="link-tertiary mt-8">
                    View case study <span aria-hidden>→</span>
                  </Link>
                </div>

                {/* visual — flat, square; hover underlines the title instead of zooming the image */}
                <Link
                  to={`/work/${p.slug}`}
                  className={`group block lg:col-span-7 ${i % 2 === 1 ? 'lg:order-1' : ''}`}
                  aria-label={`${p.name} case study`}
                  tabIndex={-1}
                >
                  <div className={`${p.theme.card} p-3 md:p-5`}>
                    <img
                      src={`/work/${p.shots[0]}.png`}
                      alt={`${p.name} — ${p.tagline}`}
                      className="aspect-[16/10] w-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                </Link>
              </article>
            </Fade>
          ))}
        </div>

        <Fade delay={0.1} className="mt-16">
          <Link to="/work" className="btn-ghost">
            All work <span aria-hidden>→</span>
          </Link>
        </Fade>
      </div>
    </section>
  )
}
