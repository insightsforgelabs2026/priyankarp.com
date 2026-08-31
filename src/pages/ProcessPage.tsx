import { useEffect } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import Process from '@/sections/Process'
import Differentiator from '@/sections/Differentiator'
import Engagement from '@/sections/Engagement'
import { Fade } from '@/components/anim'

export default function ProcessPage() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <Layout>
      <section className="bg-[var(--navy)] px-5 pb-20 pt-20 md:px-10 md:pb-24 md:pt-28">
        <div className="mx-auto max-w-6xl">
          <Fade>
            <p className="eyebrow text-[var(--paper-faint)]">Process</p>
            <h1 className="mt-6 max-w-4xl text-5xl font-bold leading-[1.08] tracking-[-0.015em] text-[var(--ink)] md:text-7xl">
              How the work <span className="accent-text">gets done.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base font-normal leading-relaxed text-[var(--paper-dim)] md:text-lg">
              Seven stages, one accountable designer, and decisions you can
              see the reasoning behind. You'll always know what's happening,
              what's next and why.
            </p>
          </Fade>
        </div>
      </section>
      <Process full />
      <Differentiator />
      <section className="bg-[var(--navy-soft)] px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 md:grid-cols-2">
          <Fade>
            <p className="eyebrow text-[var(--paper-faint)]">What you can expect</p>
            <h2 className="mt-5 text-3xl font-bold tracking-[-0.01em] text-[var(--ink)] md:text-5xl">
              No black box. No surprises.
            </h2>
          </Fade>
          <Fade delay={0.1}>
            <ul className="space-y-5">
              {[
                ['Direct communication', 'You talk to the person doing the work — always. Questions get answered by the decision-maker, not relayed.'],
                ['Visible progress', 'Regular walkthroughs of real work-in-progress, not status decks. You see the design as it forms.'],
                ['Decisions with reasons', 'Every significant choice comes with the thinking behind it, so your team can defend it after I’m gone.'],
                ['Honest scope', 'If something is out of scope or a bad idea, you’ll hear it early — not in an invoice.'],
              ].map(([t, d]) => (
                <li key={t} className="border-t border-[var(--line)] pt-5">
                  <h3 className="text-lg font-bold text-[var(--ink)]">{t}</h3>
                  <p className="mt-2 text-sm font-normal leading-relaxed text-[var(--paper-dim)]">
                    {d}
                  </p>
                </li>
              ))}
            </ul>
          </Fade>
        </div>
      </section>
      <Engagement />
      <section className="bg-[var(--lav)] px-5 py-20 text-center text-[var(--ink)] md:px-10 md:py-28">
        <Fade>
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-[-0.01em] md:text-5xl">
            See the process applied to real work.
          </h2>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/work" className="btn-pill">
              View Work <span aria-hidden>→</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--light-line)] px-7 py-3.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--blue-ink)]"
            >
              Start a Project
            </Link>
          </div>
        </Fade>
      </section>
    </Layout>
  )
}
