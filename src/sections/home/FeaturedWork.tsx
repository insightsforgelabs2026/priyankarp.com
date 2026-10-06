import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import { projects } from '@/data/projects'

/**
 * 02 — FEATURED WORK. Compact, editorial proof: one authentic frame per
 * project, the problem it solves, the studio's involvement, and a direct
 * path to the case study. Nothing decorative, nothing invented.
 */
export default function FeaturedWork() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-20" aria-labelledby="featured-work-heading">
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

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 120}>
              <Link to={`/work/${p.slug}`} className="group block" aria-label={`${p.name} case study`}>
                <div className="frame overflow-hidden bg-[var(--bg-dark)] p-3 md:p-4">
                  <img
                    src={`/work/${p.shots[0]}.png`}
                    alt={`${p.name} — ${p.tagline}`}
                    width={p.slug === 'dawnpulse' ? 1920 : 2160}
                    height={p.slug === 'dawnpulse' ? 1080 : 1350}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    className="aspect-video w-full rounded-[2px] object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
                  />
                </div>
                <div className="mt-6 flex items-baseline justify-between gap-4">
                  <p className="t-meta text-[var(--brand)]">{p.category}</p>
                  <span className="u-link shrink-0 text-[13px] font-semibold text-[var(--brand)]">
                    Read the case study →
                  </span>
                </div>
                <h3 className="mt-2 text-[1.35rem] font-semibold tracking-[-0.01em] text-[var(--ink)]">
                  {p.name}
                </h3>
                <p className="mt-2 max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  {p.homeDesc}
                </p>
                <p className="t-meta mt-4 text-[var(--text-secondary)]">
                  {p.scope.join(' · ')} — designed and built by the studio
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
