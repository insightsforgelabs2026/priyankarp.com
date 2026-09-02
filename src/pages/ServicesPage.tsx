import { useEffect } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
import Engagement from '@/sections/Engagement'
import { Fade } from '@/components/anim'
import { services } from '@/data/services'

/**
 * Services — problem-led. Every service answers a stated client problem
 * and ends with a direct path to discuss it.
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
            Design expertise for{' '}
            <span className="accent-text">difficult digital problems.</span>
          </>
        }
        lede="UX research, strategy, product design, design systems and digital experiences — every engagement senior-led, from first workshop to shipped result."
      >
        <div className="mt-10">
          <Link to="/contact" className="btn-pill">
            Start a Project <span aria-hidden>→</span>
          </Link>
        </div>
      </PageHero>

      <section className="bg-white px-5 py-24 md:px-12 md:py-32" aria-label="Service list">
        <div className="mx-auto max-w-[1400px]">
          {services.map((s, i) => (
            <Fade key={s.n}>
              <article
                className={`grid grid-cols-1 gap-10 py-14 md:grid-cols-12 md:py-16 ${
                  i > 0 ? 'border-t-2 border-[var(--ink)]' : 'border-t-2 border-[var(--ink)]'
                }`}
                aria-labelledby={`service-${s.n}`}
              >
                {/* the problem */}
                <div className="md:col-span-4">
                  <span className="sec-index text-6xl md:text-7xl" aria-hidden>{s.n}</span>
                  <h2
                    id={`service-${s.n}`}
                    className="mt-6 text-3xl font-extrabold !leading-[1.08] tracking-[-0.02em] text-[var(--ink)] md:text-5xl"
                  >
                    {s.title}
                  </h2>
                  <p className="mt-5 border-l-2 border-[var(--blue)] pl-4 text-base font-medium !leading-relaxed text-[var(--ink)]">
                    “{s.problem}”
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
                    </div>
                    <div>
                      <p className="eyebrow text-[var(--paper-faint)]">Typical deliverables</p>
                      <ul className="mt-4 space-y-2">
                        {s.deliverables.map((d) => (
                          <li key={d} className="flex items-center gap-2.5 text-sm font-medium text-[var(--ink)]">
                            <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-[var(--blue)]" />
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
                    <Link to="/contact" className="link-tertiary mt-5">
                      Discuss this problem <span aria-hidden>→</span>
                    </Link>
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
