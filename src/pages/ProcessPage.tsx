import { useEffect } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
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
      <PageHero
        eyebrow="Process"
        title={
          <>
            How the work <span className="accent-text">gets done.</span>
          </>
        }
        lede="Seven stages, one accountable designer, decisions explained with their reasoning. You always know what's happening, what's next and why."
        variant="left"
      />
      <Process full />
      <Differentiator />
      <section className="bg-[var(--navy-soft)] px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 md:grid-cols-2">
          <Fade>
            <p className="eyebrow text-[var(--paper-faint)]">What you can expect</p>
            <h2 className="mt-5 text-3xl font-bold !leading-[1.1] tracking-[-0.01em] text-[var(--ink)] md:text-5xl">
              No black box. No surprises.
            </h2>
          </Fade>
          <Fade delay={0.1}>
            <ul className="space-y-5">
              {[
                ['Direct communication', 'You talk to the person doing the work — always. Answers come from the decision-maker, not through a relay.'],
                ['Visible progress', 'Regular walkthroughs of real work-in-progress, not status decks. You watch the design form.'],
                ['Decisions with reasons', 'Every significant choice arrives with the thinking behind it, so your team can defend it long after I’m gone.'],
                ['Honest scope', 'If something is out of scope — or simply a bad idea — you hear it early, not on an invoice.'],
              ].map(([t, d]) => (
                <li key={t} className="border-t border-[var(--line)] pt-5">
                  <h3 className="text-lg font-bold !leading-[1.35] text-[var(--ink)]">{t}</h3>
                  <p className="mt-2 text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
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
          <h2 className="mx-auto max-w-2xl text-3xl font-bold !leading-[1.1] tracking-[-0.01em] md:text-5xl">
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
              Send Enquiry
            </Link>
          </div>
        </Fade>
      </section>
    </Layout>
  )
}
