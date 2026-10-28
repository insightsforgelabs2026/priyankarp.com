import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import { projects } from '@/data/projects'

/**
 * 02 — FEATURED WORK. Two case-study plates side by side, each with a large
 * authentic screenshot and metadata set like a caption.
 */
export default function FeaturedWork() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="featured-work-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal className="pt-8">
          <p className="s-label">Work</p>
          <h2 id="featured-work-heading" className="t-sec mt-6 text-[var(--ink)]">
            Selected work
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-12 md:mt-20 md:grid-cols-2 md:gap-10">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 100}>
              <Link to={`/work/${p.slug}`} className="group block" aria-label={`${p.name} case study`}>
                <div className="frame overflow-hidden bg-[var(--bg-dark)] p-2.5 md:p-3">
                  <img
                    src={`/work/${p.shots[0]}.webp`}
                    alt={`${p.name} — ${p.tagline}`}
                    width={p.slug === 'dawnpulse' ? 1920 : 2160}
                    height={p.slug === 'dawnpulse' ? 1080 : 1350}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    className="aspect-video w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
                  />
                </div>
                <div className="mt-6">
                  <p className="t-meta text-[var(--brand)]">{p.category}</p>
                  <h3 className="t-sub mt-3 text-[var(--ink)]">{p.name}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">{p.homeDesc}</p>
                  <p className="t-meta mt-5 text-[var(--text-muted)]">
                    {p.scope.join(' · ')}
                  </p>
                  <p className="mt-6 flex items-center gap-5 border-t border-[var(--border)] pt-5">
                    <span className="u-link text-[14px] font-semibold text-[var(--brand)]">
                      Read the case study →
                    </span>
                    {p.liveUrl && (
                      <span
                        role="link"
                        tabIndex={0}
                        onClick={(e) => { e.preventDefault(); e.stopPropagation(); window.open(p.liveUrl, '_blank', 'noreferrer') }}
                        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); window.open(p.liveUrl, '_blank', 'noreferrer') } }}
                        className="u-link cursor-pointer text-[14px] font-semibold text-[var(--ink)]"
                      >
                        View it live ↗
                      </span>
                    )}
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
