import { Link } from 'react-router'
import { Fade } from '@/components/anim'
import Stars from '@/sections/Cosmos'
import { projects } from '@/data/projects'

export default function WorkTeaser() {
  return (
    <section className="relative overflow-hidden bg-[var(--navy-soft)] px-5 py-24 md:px-10 md:py-36">
      <Stars count={30} />
      <div className="relative z-10 mx-auto max-w-6xl">
        <Fade className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono2 text-[11px] uppercase tracking-[0.14em] text-[var(--violet)]">
              Client work
            </p>
            <h2 className="mt-4 text-4xl font-extralight tracking-[-0.01em] text-white md:text-6xl">
              Currently <span className="grad-text font-light">shipping.</span>
            </h2>
          </div>
          <Link
            to="/work"
            data-cursor="All"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--line)] px-6 py-3 text-sm font-light text-[var(--paper)] transition-colors hover:border-[var(--violet)] hover:text-white"
          >
            View all work <span aria-hidden>→</span>
          </Link>
        </Fade>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Fade key={p.slug} delay={i * 0.1}>
              <Link to={`/work/${p.slug}`} data-cursor="Case study" className="group block">
                <article className="glass-card overflow-hidden rounded-2xl transition-transform duration-500 group-hover:-translate-y-1.5">
                  <div className="overflow-hidden">
                    <img
                      src={`/work/${p.shots[0]}.png`}
                      alt={`${p.name} website`}
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 md:p-7">
                    <div className="flex items-baseline justify-between">
                      <h3 className="text-2xl font-light text-white">{p.name}</h3>
                      <span className="font-mono2 text-[10px] uppercase tracking-[0.1em] text-[var(--paper-dim)]">
                        {p.category}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-light text-[var(--paper-dim)]">{p.tagline}</p>
                    <p className="grad-text mt-4 font-mono2 text-[10px] uppercase tracking-[0.12em]">
                      {p.result}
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
