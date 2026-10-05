import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import { projects } from '@/data/projects'

/** SELECTED CLIENT WORK. The two documented case studies — nothing invented. */
export default function SelectedWork() {
  return (
    <section className="px-5 py-20 md:px-10 md:py-32" aria-labelledby="work-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label">Work</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="work-heading" className="t-sec mt-8 max-w-xl text-[var(--ink)]">
            Selected work
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
            A closer look at digital products shaped through design, structure and development. Both projects were
            designed and built for the same client — two products, one ongoing engagement.
          </p>
        </Reveal>
        <div className="mt-12 space-y-16 md:space-y-24">
          {projects.map((p, i) => (
            <Reveal key={p.slug}>
              <article className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
                <div className={`md:col-span-8 ${i % 2 ? 'md:order-2' : ''}`}>
                  <Link to={`/work/${p.slug}`} className="group block" aria-label={`${p.name} case study`}>
                    <div className="frame overflow-hidden">
                      <img
                        src={`/work/${p.shots[0]}.png`}
                        alt={`${p.name} — ${p.tagline}`}
                        width={p.slug === 'dawnpulse' ? 1920 : 2160}
                        height={p.slug === 'dawnpulse' ? 1080 : 1350}
                        loading={i === 0 ? 'eager' : 'lazy'}
                        fetchPriority={i === 0 ? 'high' : 'auto'}
                        className="rounded-[2px] transition-transform duration-500 img-fade group-hover:scale-[1.01]"
                      />
                    </div>
                  </Link>
                </div>
                <div className={`flex flex-col justify-end md:col-span-4 ${i % 2 ? 'md:order-1' : ''}`}>
                  <p className="t-meta text-[var(--brand)]">{p.category}</p>
                  <h3 className="t-sub mt-3 text-[var(--ink)]">
                    <Link to={`/work/${p.slug}`} className="u-link">{p.name}</Link>
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">{p.homeDesc}</p>
                  <Link to={`/work/${p.slug}`} className="u-link mt-6 inline-block text-sm font-semibold text-[var(--brand)]">
                    Read the case study →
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
