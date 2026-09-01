import { useEffect } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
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
            Notes from <span className="accent-text">20 years of practice.</span>
          </>
        }
        lede="Short, opinionated perspectives on product UX, complex SaaS, AI interfaces, design systems and website UX — from real engagements, not content marketing."
      />

      <section className="bg-white px-5 pb-24 md:px-10 md:pb-32">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2">
          {notes.map((n, i) => (
            <Fade key={n.title} delay={(i % 2) * 0.08}>
              <article className="glass-card flex h-full flex-col rounded-2xl p-7 md:p-9">
                <span className="accent-text text-[11px] font-bold uppercase tracking-[0.1em]">
                  {n.tag}
                </span>
                <h2 className="mt-4 text-2xl font-bold !leading-[1.25] tracking-[-0.01em] text-[var(--ink)]">
                  {n.title}
                </h2>
                <p className="mt-4 text-sm font-normal !leading-relaxed text-[var(--paper-dim)] md:text-[15px]">
                  {n.body}
                </p>
              </article>
            </Fade>
          ))}
        </div>

        <Fade delay={0.1} className="mt-16 text-center">
          <p className="text-sm font-normal text-[var(--paper-dim)]">
            Longer case-study writing lives with the work itself.
          </p>
          <Link to="/work" className="btn-ghost mt-6">
            View work <span aria-hidden>→</span>
          </Link>
        </Fade>
      </section>
    </Layout>
  )
}
