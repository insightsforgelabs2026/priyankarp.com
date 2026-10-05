import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
import { projects } from '@/data/projects'
import { Reveal } from '@/components/Reveal'

/** Work archive — the studio's project record, presented like an index. */
export default function WorkPage() {
  return (
    <Layout>
      <PageHero
        label="Work"
        title="Selected work, documented end to end"
        lede="Product and digital design case studies, each traced from the original problem to the shipped result. No invented metrics — the work speaks in decisions and outcomes."
      />
      <section className="px-5 py-14 md:px-10 md:py-20" aria-label="Case studies">
        <div className="mx-auto max-w-[1440px] space-y-20 md:space-y-28">
          {projects.map((p, i) => (
            <Reveal key={p.slug}>
              <article className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
                <div className={`md:col-span-8 ${i % 2 ? 'md:order-2' : ''}`}>
                  <Link to={`/work/${p.slug}`} className="group block" aria-label={`${p.name} case study`}>
                    <div className="frame overflow-hidden">
                      <img
                        src={`/work/${p.shots[0]}.png`}
                        alt={`${p.name} — ${p.tagline}`}
                        width={2160}
                        height={1350}
                        loading={i === 0 ? 'eager' : 'lazy'}
                        fetchPriority={i === 0 ? 'high' : 'auto'}
                        className="rounded-[2px] transition-transform duration-500 img-fade group-hover:scale-[1.01]"
                      />
                    </div>
                  </Link>
                </div>
                <div className={`flex flex-col justify-end md:col-span-4 ${i % 2 ? 'md:order-1' : ''}`}>
                  <p className="t-meta text-[var(--brand)]">{p.category}</p>
                  <h2 className="t-sub mt-3 text-[var(--ink)]">
                    <Link to={`/work/${p.slug}`} className="u-link">{p.name}</Link>
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">{p.result}.</p>
                  <h3 className="t-meta mt-6 text-[var(--text-muted)]">Details</h3>
                  <dl className="mt-3 space-y-2.5 border-t border-[var(--border)] pt-5 text-[13px]">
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
                    Read the case study →
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </Layout>
  )
}
