import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
import { Fade } from '@/components/anim'
import { projects } from '@/data/projects'

const FILTERS = ['All', 'Brand', 'Digital', 'Product', 'AI', 'Creative'] as const
type Filter = (typeof FILTERS)[number]

/**
 * Work — a professional case-study index with simple category filtering.
 * Large editorial presentations, one project at a time. No thumbnail grid.
 */
export default function WorkPage() {
  const [filter, setFilter] = useState<Filter>('All')

  useEffect(() => {
    initLenis()
  }, [])

  const visible = projects.filter((p) => filter === 'All' || p.cats.includes(filter))

  return (
    <Layout>
      <PageHero
        eyebrow="Selected work"
        title={
          <>
            Work across brand, digital and product —{' '}
            <span className="accent-text">documented honestly.</span>
          </>
        }
        lede="Real engagements, from problem to shipped result — the decisions, the trade-offs and what went out the door."
      >
        {/* filter — simple, per the brief */}
        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter work by category">
          {FILTERS.map((f) => {
            const active = filter === f
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                aria-pressed={active}
                className={`border px-4 py-2 text-[12px] font-bold uppercase tracking-[0.08em] transition-colors ${
                  active
                    ? 'border-[var(--ink)] bg-[var(--lime)] text-[var(--ink)]'
                    : 'border-[var(--border-strong)] text-[var(--ink)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                }`}
              >
                {f}
              </button>
            )
          })}
        </div>
      </PageHero>

      {visible.map((p, i) => (
        <section
          key={p.slug}
          className={`px-5 py-20 md:px-12 md:py-32 ${i % 2 === 1 ? 'bg-[var(--bg-secondary)]' : 'bg-white'}`}
          aria-labelledby={`work-${p.slug}`}
        >
          <div className="mx-auto max-w-[1400px]">
            <Fade>
              <div className="flex flex-wrap items-end justify-between gap-4 border-t-2 border-[var(--ink)] pt-8">
                <div className="flex items-end gap-6 md:gap-10">
                  <span className="sec-index text-[6rem] md:text-[9rem]" aria-hidden>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="pb-3 rail-label text-[var(--text-muted)] md:pb-5">
                    {p.category}
                  </span>
                </div>
                <span className="pb-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)] md:pb-5">
                  {p.year}
                </span>
              </div>
              <h2
                id={`work-${p.slug}`}
                className="display-sec mt-8 max-w-4xl !normal-case text-[var(--ink)]"
              >
                {p.name}
              </h2>
              <p className="mt-5 max-w-2xl text-xl font-medium !leading-relaxed text-[var(--ink)] md:text-2xl">
                {p.result}
              </p>
            </Fade>

            <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
              <Fade className="lg:col-span-8">
                <Link
                  to={`/work/${p.slug}`}
                  className="group block"
                  aria-label={`${p.name} case study`}
                >
                  <div className={`${p.theme.card} p-3 md:p-5`}>
                    <img
                      src={`/work/${p.shots[0]}.png`}
                      alt={`${p.name} — ${p.tagline}`}
                      className="aspect-[16/10] w-full object-cover object-top"
                      loading={i === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                </Link>
              </Fade>

              <Fade delay={0.1} className="lg:col-span-4">
                <div className="flex h-full flex-col">
                  <p className="text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
                    {p.tagline}. Brand, architecture and experience designed end to end.
                  </p>
                  <div className="mt-8 border-t border-[var(--line)] pt-6">
                    <p className="eyebrow text-[var(--paper-faint)]">Capabilities</p>
                    <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.1em] !leading-loose text-[var(--paper-dim)]">
                      {p.scope.join('  ·  ')}
                    </p>
                  </div>
                  <div className="mt-6">
                    <p className="eyebrow text-[var(--paper-faint)]">Categories</p>
                    <p className="mt-3 flex flex-wrap gap-2">
                      {p.cats.map((c) => (
                        <span key={c} className="border border-[var(--border)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--text-secondary)]">
                          {c}
                        </span>
                      ))}
                    </p>
                  </div>
                  <div className="mt-auto pt-8">
                    <Link to={`/work/${p.slug}`} className="link-tertiary">
                      View case study <span aria-hidden>→</span>
                    </Link>
                  </div>
                </div>
              </Fade>
            </div>
          </div>
        </section>
      ))}

      {visible.length === 0 && (
        <section className="bg-white px-5 py-20 md:px-12 md:py-28">
          <div className="mx-auto max-w-[1400px]">
            <p className="max-w-xl text-lg font-medium !leading-relaxed text-[var(--text-secondary)]">
              No published case studies in this category yet. New work is added
              as engagements complete — or yours could be the first.
            </p>
            <Link to="/contact" className="btn-ghost mt-8">
              Start a project <span aria-hidden>→</span>
            </Link>
          </div>
        </section>
      )}

      {/* your project */}
      <section className="border-t-2 border-[var(--ink)] bg-white px-5 py-20 md:px-12 md:py-32">
        <Fade className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="rail-label text-[var(--text-muted)]">Next</p>
            <h2 className="display-sec mt-8 max-w-2xl !normal-case text-[var(--ink)]">
              Your project could be the next case study.
            </h2>
            <p className="mt-4 max-w-md text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
              Tell us what you’re building and the problem it solves.
            </p>
          </div>
          <Link to="/contact" className="btn-pill shrink-0">
            Start a Project <span aria-hidden>→</span>
          </Link>
        </Fade>
      </section>
    </Layout>
  )
}
