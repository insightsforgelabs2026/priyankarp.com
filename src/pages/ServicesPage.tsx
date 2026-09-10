import { useEffect } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
import Engagement from '@/sections/Engagement'
import { Fade } from '@/components/anim'
import { PiecesInterlock } from '@/components/banners'
import { services } from '@/data/services'
import { projects } from '@/data/projects'

/**
 * Services — the brief's five categories. Each explains what it is, the
 * problems it solves, what the studio delivers, typical engagement and
 * relevant capabilities. The complexity→clarity chain is the visual system.
 */
export default function ServicesPage() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <Layout>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Product design first —{' '}
            <span className="accent-text">web and brand in support.</span>
          </>
        }
        lede="The core business is product design: strategy, UX and UI for complex software. Web and digital experiences support it, brand underpins it — one senior, accountable hand from the first workshop to the shipped result."
      >
        <div className="rounded-2xl border border-[var(--border)] bg-white p-6 md:p-8">
          <PiecesInterlock />
        </div>
      </PageHero>

      <section className="bg-white px-5 py-16 md:px-12 md:py-24" aria-label="Service categories">
        <div className="mx-auto max-w-[1400px]">
          {services.map((s) => (
            <Fade key={s.n}>
              <article
                className="border-t-2 border-[var(--ink)] py-14 md:py-16"
                aria-labelledby={`service-${s.n}`}
              >
                <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
                  {/* identity */}
                  <div className="md:col-span-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--brand)]">
                      {s.tier === 'primary' ? 'Primary' : s.tier === 'secondary' ? 'Secondary' : s.tier === 'supporting' ? 'Supporting' : s.slug === 'ai' ? 'Specialization — within Product' : 'Specialization — within Brand'}
                    </p>
                    <span className="sec-index mt-4 block text-6xl md:text-7xl" aria-hidden>{s.n}</span>
                    <h2
                      id={`service-${s.n}`}
                      className="mt-6 text-3xl font-extrabold !leading-[1.08] tracking-[-0.02em] text-[var(--ink)] md:text-5xl"
                    >
                      <Link to={`/services/${s.slug}`} className="u-link">
                        {s.title}
                      </Link>
                    </h2>
                    <p className="mt-4 text-base font-bold !leading-snug text-[var(--ink)] md:text-lg">
                      {s.tagline}
                    </p>
                    <p className="mt-5 border-l-2 border-[var(--ink)] pl-4 text-base font-medium !leading-relaxed text-[var(--ink)]">
                      “{s.problem}”
                    </p>
                    {/* the chain — this category's visual language, in type */}
                    <p className="mt-6 text-[12px] font-bold uppercase tracking-[0.12em] !leading-loose text-[var(--text-muted)]" aria-label={`${s.title} process: ${s.chain.join(', then ')}`}>
                      {s.chain.join(' → ')}
                    </p>
                  </div>

                  {/* the answer */}
                  <div className="md:col-span-8">
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                      <div>
                        <p className="eyebrow text-[var(--paper-faint)]">What we do</p>
                        <p className="mt-4 text-sm font-normal !leading-relaxed text-[var(--paper-dim)] md:text-[15px]">
                          {s.what}
                        </p>
                        <p className="eyebrow mt-8 text-[var(--paper-faint)]">Typical engagement</p>
                        <p className="mt-3 text-sm font-medium !leading-relaxed text-[var(--ink)]">
                          {s.engagement}
                        </p>
                      </div>
                      <div>
                        <p className="eyebrow text-[var(--paper-faint)]">What the studio delivers</p>
                        <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {s.deliverables.map((d) => (
                            <li key={d} className="flex items-center gap-2.5 text-[13px] font-medium text-[var(--ink)]">
                              <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]" />
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="mt-8 border-t border-[var(--line)] pt-6">
                      <p className="text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
                        <span className="font-bold text-[var(--ink)]">What you get:</span> {s.outcome}
                      </p>
                      <div className="mt-5 flex flex-wrap items-center gap-6">
                        <Link to={`/services/${s.slug}`} className="link-tertiary">
                          Explore {s.title} <span aria-hidden>→</span>
                        </Link>
                        <Link to="/contact" className="u-link text-sm font-bold text-[var(--ink)]">
                          Discuss this problem <span aria-hidden className="text-[var(--brand)]">→</span>
                        </Link>
                        {projects.some((p) => p.cats.includes(s.title as never)) && (
                          <Link
                            to={`/work/${projects.find((p) => p.cats.includes(s.title as never))!.slug}`}
                            className="u-link text-sm font-bold text-[var(--text-secondary)]"
                          >
                            Related work <span aria-hidden className="text-[var(--ink)]">→</span>
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Fade>
          ))}
        </div>
      </section>

      <Engagement />
    </Layout>
  )
}
