import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import { projects } from '@/data/projects'
import { track } from '@/lib/analytics'

/**
 * 03 — SELECTED WORK. The work is the sales asset: large, real product shots
 * in an asymmetric editorial grid, with restrained metadata underneath.
 * No mockups, no invented imagery — approved shots only.
 */
export default function SelectedWork() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="selected-work-heading">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="w-full">
              <h2 id="selected-work-heading" className="t-sec max-w-2xl text-[var(--ink)]">
                Real products, designed and shipped.
              </h2>
            </div>
          </div>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-x-10 md:gap-y-16">
          {projects.map((p, i) => (
            <Reveal
              key={p.slug}
              delay={i * 80}
            >
              <article>
                <Link
                  to={`/work/${p.slug}`}
                  className="group block"
                  aria-label={`${p.name} case study`}
                  onClick={() => track('Portfolio', { project: p.slug, where: 'home-case-study' })}
                >
                  {p.slug === 'framework-first' ? (
                    /* Source shot is wider than 4:3; contain on a neutral plate
                       so edge text is never cropped. */
                    <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[var(--r-md)] bg-[var(--surface)] p-3 md:p-4">
                      <img
                        src={`/work/${p.shots[0]}.webp`}
                        alt={`${p.name}, ${p.tagline}`}
                        width={2160}
                        height={1350}
                        loading={i === 0 ? 'eager' : 'lazy'}
                        fetchPriority={i === 0 ? 'high' : 'auto'}
                        className="h-full w-full object-contain object-top transition-transform duration-700 img-fade group-hover:scale-[1.015]"
                      />
                    </div>
                  ) : (
                    <div className="overflow-hidden rounded-[var(--r-md)]">
                      <img
                        src={`/work/${p.shots[0]}.webp`}
                        alt={`${p.name}, ${p.tagline}`}
                        width={p.slug === 'dawnpulse' ? 1920 : 2160}
                        height={p.slug === 'dawnpulse' ? 1080 : 1350}
                        loading={i === 0 ? 'eager' : 'lazy'}
                        fetchPriority={i === 0 ? 'high' : 'auto'}
                        className="aspect-[4/3] w-full object-cover object-top transition-transform duration-700 img-fade group-hover:scale-[1.015]"
                      />
                    </div>
                  )}
                </Link>
                <div className="mt-5 border-t border-[var(--border)] pt-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--brand-text)]">
                      {p.category}
                    </p>
                  </div>
                  <h3 className="t-sub mt-3 text-[var(--ink)]">{p.name}</h3>
                  <p className="mt-2 max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {p.homeDesc}
                  </p>
                  <div className="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-2">
                    <Link
                      to={`/work/${p.slug}`}
                      className="u-link text-[15px] font-semibold text-[var(--ink)]"
                      onClick={() => track('Portfolio', { project: p.slug, where: 'home-case-study' })}
                    >
                      Read case study
                    </Link>
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-[var(--text-secondary)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:underline"
                        onClick={() => track('Portfolio', { project: p.slug, where: 'home-live-url' })}
                      >
                        View live product
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
