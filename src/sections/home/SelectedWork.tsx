import { Link } from 'react-router'
import { Fade } from '@/components/anim'
import { projects } from '@/data/projects'

/**
 * Section 04 — Selected Work. Editorial project presentations:
 * large visuals, problem-led framing, no thumbnail grid.
 */
export default function SelectedWork() {
  return (
    <section
      className="bg-[var(--bg-secondary)] px-5 py-24 md:px-10 md:py-32"
      aria-labelledby="selected-work-heading"
    >
      <div className="mx-auto max-w-6xl">
        <Fade>
          <p className="eyebrow text-[var(--paper-faint)]">Selected work</p>
          <h2
            id="selected-work-heading"
            className="mt-6 max-w-3xl text-4xl font-bold !leading-[1.08] tracking-[-0.015em] text-[var(--ink)] md:text-6xl"
          >
            Different problems. <span className="accent-text">One approach.</span>
          </h2>
          <p className="mt-5 max-w-xl text-base font-normal !leading-relaxed text-[var(--paper-dim)]">
            Understand deeply, simplify intelligently, design deliberately.
          </p>
        </Fade>

        <div className="mt-16 space-y-20 md:space-y-28">
          {projects.map((p, i) => (
            <Fade key={p.slug}>
              <article className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                {/* text */}
                <div className={`lg:col-span-5 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="flex items-baseline gap-4">
                    <span className="text-sm font-extrabold text-[var(--paper-faint)]">
                      0{i + 1}
                    </span>
                    <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--paper-dim)]">
                      {p.category}
                    </span>
                  </div>
                  <h3 className="mt-5 text-3xl font-bold !leading-[1.1] tracking-[-0.015em] text-[var(--ink)] md:text-5xl">
                    {p.name}
                  </h3>
                  <p className="mt-4 max-w-md text-lg font-medium !leading-relaxed text-[var(--ink)]">
                    {p.result}
                  </p>
                  <p className="mt-3 max-w-md text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
                    {p.tagline}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Services">
                    {p.scope.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--paper-dim)]"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                  <Link to={`/work/${p.slug}`} className="link-tertiary mt-8">
                    View case study <span aria-hidden>→</span>
                  </Link>
                </div>

                {/* visual */}
                <Link
                  to={`/work/${p.slug}`}
                  className={`group block lg:col-span-7 ${i % 2 === 1 ? 'lg:order-1' : ''}`}
                  aria-label={`${p.name} case study`}
                  tabIndex={-1}
                >
                  <div className={`${p.theme.card} overflow-hidden rounded-2xl p-3 transition-transform duration-500 group-hover:-translate-y-1.5 md:p-5`}>
                    <img
                      src={`/work/${p.shots[0]}.png`}
                      alt={`${p.name} — ${p.tagline}`}
                      className="aspect-[16/10] w-full rounded-xl object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                </Link>
              </article>
            </Fade>
          ))}
        </div>

        <Fade delay={0.1} className="mt-16">
          <Link to="/work" className="btn-ghost">
            All work <span aria-hidden>→</span>
          </Link>
        </Fade>
      </div>
    </section>
  )
}
