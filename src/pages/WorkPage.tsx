import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import { projects } from '@/data/projects'
import { Reveal } from '@/components/Reveal'
import { track } from '@/lib/analytics'

/**
 * Work index — both shipped products as large asymmetric editorial entries:
 * real product shot, category, description, result line, live link and the
 * case-study door. No mockups, no invented imagery.
 */
export default function WorkPage() {
  return (
    <Layout>
      <section className="px-5 md:px-10" aria-labelledby="work-hero">
        <div className="mx-auto max-w-[1360px] pb-14 pt-16 md:pb-20 md:pt-24">
          <Reveal delay={60}>
            <h1 id="work-hero" className="t-page max-w-3xl text-[var(--ink)]">
              Two products, designed and shipped.
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="t-lede mt-6 max-w-2xl text-[var(--text-secondary)]">
              Real work, live on the web. One client product, one venture of my own.
              Each case study walks through the full design process, from research to
              the shipped interface.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-5 pb-16 md:px-10 md:pb-24" aria-label="Case studies">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-14 md:grid-cols-12 md:gap-x-10 md:gap-y-20">
          {projects.map((p, i) => (
            <Reveal
              key={p.slug}
              delay={i * 80}
              className={i % 2 === 0 ? 'md:col-span-7' : 'md:col-span-5 md:mt-24'}
            >
              <article>
                <Link
                  to={`/work/${p.slug}`}
                  className="group block"
                  aria-label={`${p.name} case study`}
                  onClick={() => track('Portfolio', { project: p.slug, where: 'work-index-case-study' })}
                >
                  <div className="overflow-hidden rounded-[var(--r-md)]">
                    <img
                      src={`/work/${p.shots[0]}.webp`}
                      alt={`${p.name}, ${p.tagline}`}
                      width={p.slug === 'dawnpulse' ? 1920 : 2160}
                      height={p.slug === 'dawnpulse' ? 1080 : 1350}
                      loading={i === 0 ? 'eager' : 'lazy'}
                      fetchPriority={i === 0 ? 'high' : 'auto'}
                      className="w-full transition-transform duration-700 img-fade group-hover:scale-[1.015]"
                    />
                  </div>
                </Link>
                <div className="mt-6 border-t border-[var(--border)] pt-5">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
                    {p.category}
                  </p>
                  <h2 className="t-sub mt-3 text-[var(--ink)]">
                    <Link
                      to={`/work/${p.slug}`}
                      className="u-link"
                      onClick={() => track('Portfolio', { project: p.slug, where: 'work-index-case-study' })}
                    >
                      {p.name}
                    </Link>
                  </h2>
                  <p className="mt-2 max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {p.homeDesc}
                  </p>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
                    {p.result}.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                    <Link
                      to={`/work/${p.slug}`}
                      className="u-link text-sm font-semibold text-[var(--brand-text)]"
                      onClick={() => track('Portfolio', { project: p.slug, where: 'work-index-case-study' })}
                    >
                      Read the case study
                    </Link>
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="u-link text-sm font-semibold text-[var(--ink)]"
                        onClick={() => track('Portfolio', { project: p.slug, where: 'work-index-live-url' })}
                      >
                        View it live
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </Layout>
  )
}
