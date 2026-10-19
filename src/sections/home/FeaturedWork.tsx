import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import { projects } from '@/data/projects'

/**
 * 04 — RESULTS. Two case study cards: a result headline, one line on the
 * problem, and a direct path to how it was done. Nothing invented.
 */
export default function FeaturedWork() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-20" aria-labelledby="results-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label">Results</p>
          <h2 id="results-heading" className="t-sec mt-6 text-[var(--ink)]">
            Results
          </h2>
        </Reveal>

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
                <h3 className="mt-6 text-[1.35rem] font-semibold tracking-[-0.01em] text-[var(--ink)]">
                  {p.name}: {p.result}
                </h3>
                <p className="mt-2 max-w-md text-[15px] text-[var(--text-secondary)]">
                  {p.homeDesc}
                </p>
                <span className="u-link mt-4 inline-block text-[13px] font-semibold text-[var(--brand)]">
                  See how it was done →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
