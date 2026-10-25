import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import { projects } from '@/data/projects'

/**
 * 02 — FEATURED WORK. Editorial plates: oversized index numerals, large
 * authentic screenshots with deliberate offsets, and metadata set like
 * captions. Composition alternates so no two plates share one rhythm.
 */
export default function FeaturedWork() {
  return (
    <section className="px-5 py-20 md:px-10 md:py-28" aria-labelledby="featured-work-heading">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-6 border-t-[1.5px] border-[var(--ink)] pt-8 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-7">
            <p className="s-label">Work</p>
            <h2 id="featured-work-heading" className="t-sec mt-6 text-[var(--ink)]">
              Selected work
            </h2>
          </Reveal>
          <Reveal delay={120} className="md:col-span-5">
            <p className="max-w-xl text-[15px] text-[var(--text-secondary)] md:ml-auto">
              Two products, designed and built end to end by the studio for the same client — one ongoing
              engagement. Each case study documents the problem, the decisions and what was delivered.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-28">
          {projects.map((p, i) => (
            <Reveal key={p.slug}>
              <Link
                to={`/work/${p.slug}`}
                className="group grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10"
                aria-label={`${p.name} case study`}
              >
                {/* Image plate — offset column, alternates sides */}
                <div className={`relative mt-14 md:mt-[5.5rem] md:col-span-8 ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                  <span
                    aria-hidden
                    className={`idx pointer-events-none absolute z-10 text-[6rem] md:text-[9rem] ${
                      i % 2 === 1 ? '-top-12 right-0 md:-top-[5.5rem] md:right-2' : '-top-12 left-0 md:-top-[5.5rem] md:left-2'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="frame overflow-hidden bg-[var(--bg-dark)] p-2.5 md:p-3">
                    <img
                      src={`/work/${p.shots[0]}.png`}
                      alt={`${p.name} — ${p.tagline}`}
                      width={p.slug === 'dawnpulse' ? 1920 : 2160}
                      height={p.slug === 'dawnpulse' ? 1080 : 1350}
                      loading={i === 0 ? 'eager' : 'lazy'}
                      className="aspect-video w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
                    />
                  </div>
                </div>
                {/* Caption column */}
                <div className={`flex flex-col justify-end md:col-span-4 ${i % 2 === 1 ? 'md:order-1' : ''}`}>
                  <p className="t-meta text-[var(--brand)]">{p.category}</p>
                  <h3 className="t-sub mt-3 text-[var(--ink)]">{p.name}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">{p.homeDesc}</p>
                  <p className="t-meta mt-5 text-[var(--text-muted)]">
                    {p.scope.join(' · ')}
                  </p>
                  <p className="mt-6 border-t border-[var(--border)] pt-5">
                    <span className="u-link text-[14px] font-semibold text-[var(--brand)]">
                      Read the case study →
                    </span>
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
