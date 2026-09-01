import { useEffect } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
import { Fade } from '@/components/anim'
import { projects } from '@/data/projects'

/**
 * Work — a professional case-study index.
 * Large editorial presentations, one project at a time. No thumbnail grid.
 */
export default function WorkPage() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <Layout>
      <PageHero
        eyebrow="Selected work"
        title={
          <>
            We work on products and experiences where{' '}
            <span className="accent-text">complexity gets in the way.</span>
          </>
        }
        lede="Two engagements, documented honestly — the problem, the decisions, the trade-offs and what shipped."
      />

      {projects.map((p, i) => (
        <section
          key={p.slug}
          className={`px-5 py-20 md:px-10 md:py-28 ${i % 2 === 1 ? 'bg-[var(--bg-secondary)]' : 'bg-white'}`}
          aria-labelledby={`work-${p.slug}`}
        >
          <div className="mx-auto max-w-6xl">
            <Fade>
              <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[var(--border-strong)] pt-8">
                <div className="flex items-end gap-6 md:gap-8">
                  <span className="index-num text-6xl text-[var(--ink)] md:text-8xl" aria-hidden>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="pb-2 text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--paper-dim)] md:pb-3">
                    {p.category}
                  </span>
                </div>
                <span className="pb-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--paper-faint)] md:pb-3">
                  {p.year}
                </span>
              </div>
              <h2
                id={`work-${p.slug}`}
                className="mt-6 max-w-4xl text-4xl font-extrabold !leading-[1.05] tracking-[-0.02em] text-[var(--ink)] md:text-6xl"
              >
                {p.name}
              </h2>
              <p className="mt-5 max-w-2xl text-xl font-medium !leading-relaxed text-[var(--ink)] md:text-2xl">
                {p.result}
              </p>
            </Fade>

            <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* large visual */}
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

              {/* context + capabilities */}
              <Fade delay={0.1} className="lg:col-span-4">
                <div className="flex h-full flex-col">
                  <p className="text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
                    {p.tagline}. {p.scope.includes('Product UX') ? 'Brand, site and product experience designed end to end.' : 'Brand, architecture and digital experience designed end to end.'}
                  </p>
                  <div className="mt-8 border-t border-[var(--line)] pt-6">
                    <p className="eyebrow text-[var(--paper-faint)]">Capabilities</p>
                    <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.1em] !leading-loose text-[var(--paper-dim)]">
                      {p.scope.join('  ·  ')}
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

      {/* your project */}
      <section className="border-t border-[var(--line)] bg-white px-5 py-20 md:px-10 md:py-28">
        <Fade className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="eyebrow text-[var(--paper-faint)]">Next</p>
            <h2 className="mt-4 max-w-xl text-3xl font-bold !leading-[1.1] tracking-[-0.01em] text-[var(--ink)] md:text-5xl">
              Your project could be the third case study.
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
