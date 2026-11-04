import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import { projects } from '@/data/projects'

/**
 * 03 — SELECTED WORK. The work is the sales asset, so it leads the page:
 * large, real project shots in an asymmetric editorial grid, with restrained
 * metadata underneath. No mockups, no invented imagery — approved shots only.
 */
export default function SelectedWork() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="selected-work-heading">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="s-label">Selected work</p>
              <h2 id="selected-work-heading" className="t-sec mt-6 max-w-2xl">
                Real products, designed end to end.
              </h2>
            </div>
            <Link to="/work" className="u-link text-sm font-semibold text-[var(--brand)]">
              Browse the work archive →
            </Link>
          </div>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-x-10 md:gap-y-20">
          {projects.map((p, i) => (
            <Reveal
              key={p.slug}
              delay={i * 80}
              className={i % 2 === 0 ? 'md:col-span-7' : 'md:col-span-5 md:mt-24'}
            >
              <article>
                <Link to={`/work/${p.slug}`} className="group block" aria-label={`${p.name} case study`}>
                  <div className="overflow-hidden rounded-[var(--r-md)]">
                    <img
                      src={`/work/${p.shots[0]}.webp`}
                      alt={`${p.name} — ${p.tagline}`}
                      width={p.slug === 'dawnpulse' ? 1920 : 2160}
                      height={p.slug === 'dawnpulse' ? 1080 : 1350}
                      loading={i === 0 ? 'eager' : 'lazy'}
                      fetchPriority={i === 0 ? 'high' : 'auto'}
                      className="w-full transition-transform duration-700 img-fade group-hover:scale-[1.015]"
                    />
                  </div>
                </Link>
                <div className="mt-6 border-t border-[var(--border)] pt-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-[13px] font-semibold tracking-wide text-[var(--text-muted)]">
                      {String(i + 1).padStart(2, '0')} · {p.category}
                    </p>
                    <p className="text-[13px] text-[var(--text-muted)]">{p.year}</p>
                  </div>
                  <h3 className="t-sub mt-3 text-[var(--ink)]">
                    <Link to={`/work/${p.slug}`} className="u-link">{p.name}</Link>
                  </h3>
                  <p className="mt-2 max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {p.homeDesc}
                  </p>
                  <div className="mt-4 flex items-center gap-5">
                    <Link to={`/work/${p.slug}`} className="u-link text-sm font-semibold text-[var(--brand)]">
                      Read the case study →
                    </Link>
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noreferrer" className="u-link text-sm font-semibold text-[var(--ink)]">
                        View it live ↗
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
