import { Link } from 'react-router'
import { Fade, WordReveal } from '@/components/anim'
import { projects } from '@/data/projects'

/**
 * Selected Work — full-bleed editorial blocks. Oversized index numeral,
 * large visual, problem-led framing. Cobalt rail on hover.
 */
export default function SelectedWork() {
  return (
    <section className="bg-white px-5 py-24 md:px-12 md:py-36" aria-labelledby="selected-work-heading">
      <div className="mx-auto max-w-[1400px]">
        <Fade>
          <p className="rail-label text-[var(--text-muted)]">Case studies</p>
        </Fade>
        <WordReveal
          as="h2"
          text="Different problems. One approach."
          className="display-sec mt-8 max-w-4xl !normal-case text-[var(--ink)]"
          stagger={0.05}
        />
        <Fade className="mt-6 max-w-xl">
          <p className="text-base font-normal !leading-relaxed text-[var(--text-secondary)] md:text-lg">
            Understand deeply, simplify intelligently, design deliberately.
          </p>
        </Fade>

        <div className="mt-16 space-y-24 md:mt-24 md:space-y-32">
          {projects.map((p, i) => (
            <Fade key={p.slug}>
              <article className="grid grid-cols-1 gap-10 border-t-2 border-[var(--ink)] pt-10 lg:grid-cols-12 lg:gap-16 lg:pt-14">
                {/* oversized outlined index numeral */}
                <div className="hidden lg:col-span-2 lg:block" aria-hidden>
                  <span className="sec-index text-[7rem] xl:text-[8.5rem]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                {/* text */}
                <div className={`lg:col-span-4 ${i % 2 === 1 ? 'lg:order-3' : ''}`}>
                  <span className="rail-label text-[var(--text-muted)]">{p.category}</span>
                  <h3 className="mt-6 text-4xl font-extrabold !leading-[1.02] tracking-[-0.03em] text-[var(--ink)] md:text-5xl">
                    {p.name}
                  </h3>
                  <p className="mt-5 max-w-md text-lg font-semibold !leading-relaxed text-[var(--ink)] md:text-xl">
                    {p.result}
                  </p>
                  <p className="mt-4 max-w-md text-[15px] font-normal !leading-relaxed text-[var(--text-secondary)]">
                    {p.tagline}
                  </p>
                  <p className="mt-7 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {p.scope.join('  ·  ')}
                  </p>
                  <Link to={`/work/${p.slug}`} className="u-link mt-9 inline-block text-base font-bold text-[var(--ink)]">
                    View case study <span aria-hidden className="text-[var(--blue)]">→</span>
                  </Link>
                </div>

                {/* visual — flat, square, cobalt-rail hover handled by ed-row on parent link */}
                <Link
                  to={`/work/${p.slug}`}
                  className={`group block lg:col-span-6 ${i % 2 === 1 ? 'lg:order-1' : ''}`}
                  aria-label={`${p.name} case study`}
                  tabIndex={-1}
                >
                  <div className={`${p.theme.card} p-3 transition-shadow duration-200 md:p-5`}>
                    <img
                      src={`/work/${p.shots[0]}.png`}
                      alt={`${p.name} — ${p.tagline}`}
                      className="aspect-[16/10] w-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                </Link>
              </article>
            </Fade>
          ))}
        </div>

        <Fade delay={0.1} className="mt-20">
          <Link to="/work" className="btn-ghost">
            All work <span aria-hidden>→</span>
          </Link>
        </Fade>
      </div>
    </section>
  )
}
