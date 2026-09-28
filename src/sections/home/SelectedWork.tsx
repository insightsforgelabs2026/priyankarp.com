import { Link } from 'react-router'
import { projects } from '@/data/projects'
import { Reveal } from '@/components/Reveal'
import Motif from '@/components/Motif'

/**
 * 04 — SELECTED WORK. Studio-archive presentation: alternating large
 * frames, full metadata, no card grid. Only real projects.
 */
export default function SelectedWork() {
  return (
    <section className="bg-[var(--surface)] px-5 py-16 md:px-10 md:py-24" aria-labelledby="work-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label"><span className="n">04</span> Selected work</p>
        </Reveal>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <Reveal delay={60}>
            <h2 id="work-heading" className="t-sec max-w-xl text-[var(--ink)]">
              Documented work, from problem to shipped product
            </h2>
          </Reveal>
          <Reveal delay={120} className="flex flex-col items-start gap-3 md:items-end">
            <Motif />
            <Link to="/work" className="u-link text-sm font-bold text-[var(--brand)]">
              Full archive →
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 space-y-16 md:space-y-24">
          {projects.map((p, i) => (
            <Reveal key={p.slug}>
              <article className={`grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10 ${i % 2 ? '' : ''}`}>
                <div className={`md:col-span-8 ${i % 2 ? 'md:order-2' : ''}`}>
                  <Link to={`/work/${p.slug}`} className="group block" aria-label={`${p.name} case study`}>
                    <div className="frame overflow-hidden">
                      <img
                        src={`/work/${p.shots[0]}.png`}
                        alt={`${p.name} — ${p.tagline}`}
                        width={1440}
                        height={900}
                        loading="lazy"
                        className="transition-transform duration-500 group-hover:scale-[1.01]"
                      />
                    </div>
                    <div className="frame mt-4 overflow-hidden md:-mt-10 md:ml-auto md:w-2/3 md:border-4 md:border-[var(--surface)]">
                      <img
                        src={`/work/${p.shots[1]}.png`}
                        alt={`${p.name} — interface detail`}
                        width={1440}
                        height={900}
                        loading="lazy"
                        className="transition-transform duration-500 group-hover:scale-[1.01]"
                      />
                    </div>
                  </Link>
                </div>
                <div className={`flex flex-col justify-end md:col-span-4 ${i % 2 ? 'md:order-1' : ''}`}>
                  <p className="t-meta text-[var(--brand)]">{p.category}</p>
                  <h3 className="t-sub mt-3 text-[var(--ink)]">
                    <Link to={`/work/${p.slug}`} className="u-link">{p.name}</Link>
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">{p.result}.</p>
                  <dl className="mt-6 space-y-2.5 border-t border-[var(--border)] pt-5 text-[13px]">
                    <div className="flex gap-3">
                      <dt className="w-24 shrink-0 font-bold text-[var(--text-muted)]">Role</dt>
                      <dd className="text-[var(--ink)]">{p.role}</dd>
                    </div>
                    <div className="flex gap-3">
                      <dt className="w-24 shrink-0 font-bold text-[var(--text-muted)]">Scope</dt>
                      <dd className="text-[var(--ink)]">{p.scope.join(', ')}</dd>
                    </div>
                    <div className="flex gap-3">
                      <dt className="w-24 shrink-0 font-bold text-[var(--text-muted)]">Year</dt>
                      <dd className="text-[var(--ink)]">{p.year}</dd>
                    </div>
                  </dl>
                  <Link to={`/work/${p.slug}`} className="u-link mt-6 inline-block text-sm font-bold text-[var(--brand)]">
                    View Case Study →
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
