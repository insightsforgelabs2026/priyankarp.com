import { useEffect } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Cursor from '@/sections/Cursor'
import Layout from '@/sections/Layout'
import { Fade } from '@/components/anim'
import { projects } from '@/data/projects'
import { mailto } from '@/lib/site'

export default function WorkPage() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <>
      <Cursor />
      <Layout>
        {/* header — light lavender like f1studioz work page */}
        <section className="bg-[var(--lav)] px-5 pb-20 pt-20 text-[var(--ink)] md:px-10 md:pb-28 md:pt-28">
          <div className="mx-auto max-w-6xl">
            <Fade>
              <p className="font-mono2 text-[11px] uppercase tracking-[0.14em] text-[var(--blue)]">
                Work — Case studies
              </p>
              <h1 className="mt-6 max-w-4xl text-5xl font-extralight leading-[1.08] tracking-[-0.015em] md:text-8xl">
                Behind every <span className="grad-text font-light">great design</span> is a
                great story
              </h1>
              <p className="mt-8 max-w-xl text-base font-light leading-relaxed text-[var(--lav-dim)] md:text-lg">
                Brand, UX and website design for products we believe in. Each
                engagement follows the same discipline — analyze, identify,
                create, validate, deliver.
              </p>
            </Fade>
          </div>
        </section>

        {/* project cards */}
        <section className="bg-[var(--lav)] px-5 pb-24 md:px-10 md:pb-36">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2">
            {projects.map((p, i) => (
              <Fade key={p.slug} delay={i * 0.1} className={i % 2 === 1 ? 'md:mt-16' : ''}>
                <Link to={`/work/${p.slug}`} data-cursor="Case study" className="group block">
                  <article className="overflow-hidden rounded-2xl border border-[var(--light-line)] bg-white shadow-[0_20px_60px_-30px_rgba(14,17,40,0.25)] transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_30px_80px_-30px_rgba(23,23,232,0.35)]">
                    {/* dark card header like f1studioz */}
                    <div className={`${p.theme.card} px-7 py-8 md:px-9 md:py-10`}>
                      <div className="flex items-center justify-between">
                        <span className={`font-mono2 text-[10px] uppercase tracking-[0.14em] ${p.theme.accent}`}>
                          {p.category}
                        </span>
                        <span className={`font-mono2 text-[10px] uppercase tracking-[0.1em] ${p.theme.sub}`}>
                          {p.year}
                        </span>
                      </div>
                      <h2 className={`mt-5 text-3xl font-extralight leading-tight md:text-4xl ${p.theme.ink}`}>
                        {p.tagline}
                      </h2>
                      <p className={`mt-4 text-sm font-light ${p.theme.sub}`}>{p.result}</p>
                    </div>
                    {/* screenshot */}
                    <div className="overflow-hidden">
                      <img
                        src={`/work/${p.shots[0]}.png`}
                        alt={`${p.name} website design`}
                        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex items-center justify-between border-t border-[var(--light-line)] px-7 py-5 md:px-9">
                      <div className="flex flex-wrap gap-2">
                        {p.scope.slice(0, 3).map((s) => (
                          <span
                            key={s}
                            className="rounded-full border border-[var(--light-line)] px-3 py-1 font-mono2 text-[9px] uppercase tracking-[0.1em] text-[var(--lav-dim)]"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                      <span className="shrink-0 text-[var(--blue)] transition-transform duration-300 group-hover:translate-x-1.5">
                        →
                      </span>
                    </div>
                  </article>
                </Link>
              </Fade>
            ))}

            {/* your project card */}
            <Fade delay={0.2} className="md:mt-16">
              <a href={mailto('New project')} data-cursor="Start" className="group block h-full">
                <article className="flex h-full min-h-[320px] flex-col items-center justify-center gap-5 rounded-2xl border-2 border-dashed border-[var(--light-line)] px-8 text-center transition-colors duration-300 hover:border-[var(--blue)]">
                  <span className="grad-text text-4xl font-extralight">+</span>
                  <h2 className="text-2xl font-extralight text-[var(--ink)] md:text-3xl">
                    Your product could be next
                  </h2>
                  <p className="max-w-xs text-sm font-light leading-relaxed text-[var(--lav-dim)]">
                    One new engagement at a time. Tell us what you're building.
                  </p>
                  <span className="btn-pill !py-2.5 !text-[13px]">
                    Start a project <span aria-hidden>→</span>
                  </span>
                </article>
              </a>
            </Fade>
          </div>
        </section>
      </Layout>
    </>
  )
}
