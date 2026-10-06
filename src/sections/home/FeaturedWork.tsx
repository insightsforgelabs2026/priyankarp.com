import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import { projects } from '@/data/projects'

/**
 * 02 — FEATURED WORK. Editorial index treatment: oversized numbered entries
 * with the authentic product frame alongside — alternating alignment so the
 * two projects read as two distinct stories, not a card grid.
 */
export default function FeaturedWork() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="featured-work-heading">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
          <Reveal className="md:col-span-6">
            <p className="s-label">Work</p>
            <h2 id="featured-work-heading" className="t-sec mt-6 text-[var(--ink)]">
              Selected work
            </h2>
          </Reveal>
          <Reveal delay={120} className="md:col-span-6">
            <p className="max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)] md:ml-auto">
              Two products, designed and built end to end by the studio for the same client — one ongoing
              engagement. Each case study documents the problem, the decisions and what was delivered.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-28">
          {projects.map((p, i) => (
            <Reveal key={p.slug}>
              <article
                className={`grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10 ${
                  i % 2 === 1 ? '' : ''
                }`}
              >
                {/* Index column — number, title, metadata */}
                <div className={`md:col-span-5 ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                  <Link to={`/work/${p.slug}`} className="group block" aria-label={`${p.name} case study`}>
                    <p className="t-meta flex items-baseline gap-4 text-[var(--text-muted)]">
                      <span className="font-bold tabular-nums text-[var(--brand)]">{String(i + 1).padStart(2, '0')}</span>
                      {p.category}
                    </p>
                    <h3 className="mt-4 font-bold leading-[1.05] tracking-[-0.03em] text-[var(--ink)] transition-colors group-hover:text-[var(--brand)] text-[clamp(2rem,3.4vw,3rem)]">
                      {p.name}
                    </h3>
                    <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)]">
                      {p.homeDesc}
                    </p>
                    <p className="t-meta mt-5 text-[var(--text-secondary)]">{p.scope.join(' · ')}</p>
                    <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand)]">
                      <span className="u-link">Read the case study</span>
                      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </p>
                  </Link>
                </div>
                {/* Frame column — authentic product screenshot */}
                <div className={`md:col-span-7 ${i % 2 === 1 ? 'md:order-1' : ''}`}>
                  <Link to={`/work/${p.slug}`} className="group block" aria-hidden="true" tabIndex={-1}>
                    <div className="frame overflow-hidden bg-[var(--bg-dark)] p-3 md:p-4">
                      <img
                        src={`/work/${p.shots[0]}.png`}
                        alt=""
                        width={p.slug === 'dawnpulse' ? 1920 : 2160}
                        height={p.slug === 'dawnpulse' ? 1080 : 1350}
                        loading={i === 0 ? 'eager' : 'lazy'}
                        className="aspect-video w-full rounded-[2px] object-cover object-top transition-transform duration-700 group-hover:scale-[1.015]"
                      />
                    </div>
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
