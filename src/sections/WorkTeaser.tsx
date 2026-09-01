import { Link } from 'react-router'
import { Fade } from '@/components/anim'
import { projects } from '@/data/projects'

export default function WorkTeaser() {
  return (
    <section
      className="bg-[var(--navy-soft)] px-5 py-24 md:px-10 md:py-32"
      aria-labelledby="work-teaser-heading"
    >
      <div className="mx-auto max-w-6xl">
        <Fade className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-[var(--paper-faint)]">Selected work</p>
            <h2
              id="work-teaser-heading"
              className="mt-5 text-4xl font-bold !leading-[1.08] tracking-[-0.015em] text-[var(--ink)] md:text-6xl"
            >
              Designed, built <span className="accent-text">and shipped.</span>

            </h2>
          </div>
          <Link to="/work" className="btn-ghost w-fit">
            View all work <span aria-hidden>→</span>
          </Link>
        </Fade>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Fade key={p.slug} delay={i * 0.1}>
              <Link
                to={`/work/${p.slug}`}
                className="group block h-full"
                aria-label={`${p.name} case study`}
              >
                <article className="glass-card flex h-full flex-col overflow-hidden rounded-2xl transition-colors duration-300 group-hover:border-[var(--blue-soft)]">
                  <div className="overflow-hidden border-b border-[var(--line)]">
                    <img
                      src={`/work/${p.shots[0]}.png`}
                      alt={`${p.name} website — homepage`}
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-2xl font-bold !leading-[1.25] text-[var(--ink)]">{p.name}</h3>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--paper-faint)]">
                        {p.category}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
                      {p.tagline}
                    </p>
                    <p className="accent-text mt-auto pt-5 text-[12px] font-bold">
                      {p.result}{' '}
                      <span
                        aria-hidden
                        className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </p>
                  </div>
                </article>
              </Link>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  )
}
