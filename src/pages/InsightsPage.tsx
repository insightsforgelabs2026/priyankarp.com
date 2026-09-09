import { useEffect } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
import { IdeasNotes } from '@/components/banners'
import { Fade } from '@/components/anim'
import { notes } from '@/data/notes'

export default function InsightsPage() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <Layout>
      <PageHero
        eyebrow="Insights"
        title={
          <>
            Ideas worth <span className="accent-text">exploring.</span>
          </>
        }
        lede="Short, considered perspectives on design, product, UX, AI, digital and brand — from real practice, not content marketing."
      >
        <IdeasNotes />
      </PageHero>

      <section className="bg-white px-5 pb-24 md:px-12 md:pb-32">
        <div className="mx-auto max-w-[1400px] border-b border-[var(--border)]">
          {notes.map((n, i) => (
            <Fade key={n.title} delay={(i % 2) * 0.08}>
              <article id={`note-${i}`} className="ed-row grid scroll-mt-24 grid-cols-1 gap-4 py-9 md:grid-cols-12 md:gap-10 md:py-11">
                <span className="accent-text text-[11px] font-bold uppercase tracking-[0.1em] md:col-span-2">
                  {n.tag}
                </span>
                <h2 className="text-2xl font-extrabold !leading-[1.2] tracking-[-0.015em] text-[var(--ink)] md:col-span-4 md:text-3xl">
                  {n.title}
                </h2>
                <p className="text-sm font-normal !leading-relaxed text-[var(--paper-dim)] md:col-span-5 md:text-[15px]">
                  {n.body}
                </p>
                <div className="md:col-span-1 md:justify-self-end md:self-center">
                  <Link
                    to={`/insights/${n.slug}`}
                    className="u-link text-[13px] font-semibold text-[var(--brand)]"
                    aria-label={`Read: ${n.title}`}
                  >
                    Read →
                  </Link>
                </div>
              </article>
            </Fade>
          ))}
        </div>

        <Fade delay={0.1} className="mx-auto mt-16 max-w-[1400px]">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-normal text-[var(--paper-dim)]">
                Longer case-study writing lives with the work itself.
              </p>
              <Link to="/work" className="btn-ghost mt-5">
                View work <span aria-hidden>→</span>
              </Link>
            </div>
            <div className="max-w-xl md:text-right">
              <p className="text-sm font-normal text-[var(--paper-dim)]">
                Recognize one of these problems in your own product?
              </p>
              <Link to="/contact" className="btn-pill mt-5 md:ml-auto">
                Start a project <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </Fade>
      </section>
    </Layout>
  )
}
