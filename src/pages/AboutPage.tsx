import { useEffect } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import { Fade, WordReveal } from '@/components/anim'

const beliefs = [
  {
    t: 'Clarity is a business outcome',
    d: 'A clear brand wins trust faster. A clear product needs less support. A clear website converts better. Design earns its budget by making complicated things easy to buy, use and understand.',
  },
  {
    t: 'Screens come last',
    d: 'Interface design is the visible end of a chain of decisions — positioning, structure, language. When those are made honestly, the interface almost designs itself. When they aren’t, no amount of polish saves it.',
  },
  {
    t: 'Senior means accountable',
    d: 'The studio is deliberately one senior hand. The person who takes the brief does the strategy, the design and the build — and answers for the result. No handoffs, no broken telephone, no juniors learning on your budget.',
  },
]

const fit = [
  'A founder turning a complex product into something people understand in one visit',
  'A company whose brand no longer matches the business it has become',
  'A product team drowning in interface debt and inconsistent screens',
  'A leadership team that wants design and frontend from one accountable source',
]

/** About — who is behind the studio, what it believes, how it works, what fits. */
export default function AboutPage() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <Layout>
      {/* statement */}
      <section className="px-5 pb-16 pt-28 md:px-12 md:pt-36" aria-labelledby="about-heading">
        <div className="mx-auto max-w-[1400px]">
          <Fade>
            <p className="rail-label text-[var(--text-secondary)]">About the studio</p>
          </Fade>
          <WordReveal
            as="h1"
            text="One senior designer. The whole problem."
            className="display-page mt-8 max-w-4xl !normal-case text-[var(--ink)]"
            stagger={0.05}
          />
          <Fade delay={0.1}>
            <p className="mt-8 max-w-2xl text-lg !leading-relaxed text-[var(--text-secondary)] md:text-xl">
              Priyankar P is an independent design studio — deliberately. One
              senior designer holds the whole problem: the strategy, the brand,
              the interface and the build. Decisions happen in the room, the
              work gets full attention, and nothing is lost between the brief
              and the shipped result.
            </p>
          </Fade>
        </div>
      </section>

      {/* beliefs */}
      <section className="bg-white px-5 py-16 md:px-12 md:py-24" aria-label="What the studio believes">
        <div className="mx-auto max-w-[1400px]">
          <Fade>
            <p className="rail-label">What the studio believes</p>
          </Fade>
          <div className="mt-12 border-b border-[var(--border)]">
            {beliefs.map((b, i) => (
              <Fade key={b.t} delay={i * 0.05}>
                <div className="ed-row grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-10 md:py-10">
                  <span className="index-num text-2xl text-[var(--paper-faint)] md:col-span-1">
                    0{i + 1}
                  </span>
                  <h2 className="text-2xl font-extrabold !leading-[1.2] tracking-[-0.015em] text-[var(--ink)] md:col-span-4 md:text-3xl">
                    {b.t}
                  </h2>
                  <p className="text-[15px] font-normal !leading-relaxed text-[var(--paper-dim)] md:col-span-7">
                    {b.d}
                  </p>
                </div>
              </Fade>
            ))}
          </div>
        </div>
      </section>

      {/* how it works / direct collaboration */}
      <section className="bg-[var(--bg-inverse)] px-5 py-20 text-[var(--on-dark)] md:px-12 md:py-28" aria-label="How working together feels">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-2">
          <Fade>
            <p className="rail-label rail-label-on-dark text-[var(--on-dark-faint)]">Direct collaboration</p>
            <h2 className="display-sec mt-8 !normal-case text-[var(--on-dark)]">
              What independence actually buys you.
            </h2>
          </Fade>
          <Fade delay={0.1}>
            <ul className="space-y-5">
              {[
                ['The person you brief does the work', 'Strategy, design and frontend stay in one head — coherence is free.'],
                ['Decisions in days, not committees', 'No account layers or internal politics between you and the answer.'],
                ['Senior attention on every screen', 'Twenty years of practice applied to your problem directly, not supervised from a distance.'],
                ['Honest scope', 'If the studio isn’t the right fit, you’ll hear that in the first conversation — with a pointer to what is.'],
              ].map(([t, d]) => (
                <li key={t} className="border-t border-[var(--on-dark-line)] pt-5">
                  <h3 className="text-lg font-bold !leading-[1.35] text-[var(--on-dark)]">{t}</h3>
                  <p className="mt-2 text-sm font-normal !leading-relaxed text-[var(--on-dark-dim)]">{d}</p>
                </li>
              ))}
            </ul>
          </Fade>
        </div>
      </section>

      {/* good fit */}
      <section className="px-5 py-16 md:px-12 md:py-24" aria-label="What kinds of projects fit">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12">
          <Fade className="md:col-span-5">
            <p className="rail-label text-[var(--text-secondary)]">Good fit</p>
            <h2 className="display-sec mt-8 !normal-case text-[var(--ink)]">
              Projects this studio is built for.
            </h2>
            <Link to="/contact" className="btn-pill mt-10">
              Start a project <span aria-hidden>→</span>
            </Link>
          </Fade>
          <Fade delay={0.1} className="md:col-span-7">
            <ul className="space-y-0 border-b border-[var(--border)]">
              {fit.map((f) => (
                <li key={f} className="flex gap-4 border-t border-[var(--border)] py-5">
                  <span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--brand)]" />
                  <p className="text-base font-normal !leading-relaxed text-[var(--paper-dim)]">{f}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm font-normal !leading-relaxed text-[var(--paper-faint)]">
              Twenty years across brand, product and digital — recently shipped:
              plain-English marketing analytics and a four-stage learning system.
            </p>
          </Fade>
        </div>
      </section>
    </Layout>
  )
}
