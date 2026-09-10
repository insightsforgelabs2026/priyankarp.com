import { useEffect } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import { Fade, WordReveal } from '@/components/anim'

const beliefs = [
  {
    t: 'Complexity should not be passed to users',
    d: 'Every product carries real complexity — rules, data, edge cases. The design question is never whether it exists, only who carries it. Good design absorbs it into structure, defaults and sequencing so the person using the product doesn’t have to.',
  },
  {
    t: 'Screens come last',
    d: 'Interface design is the visible end of a chain of decisions — positioning, structure, language. When those are made honestly, the interface almost designs itself. When they aren’t, no amount of polish saves it.',
  },
  {
    t: 'Design must account for how things get built',
    d: 'Decisions are made with implementation in mind — states, data, constraints, and the component system behind the screen. Twenty years of building what gets designed keeps the work honest and shippable.',
  },
]

const how = [
  ['Understand', 'Business, users, product and constraints — before any screen is drawn.'],
  ['Define', 'The actual problem, stated plainly enough to build against.'],
  ['Design', 'Flows, interactions, interfaces and the system behind them.'],
  ['Validate', 'Prototype, test, refine — before anyone commits to build.'],
  ['Ship', 'Production-ready design, documented systems, and implementation where the engagement includes it.'],
]

const fit = [
  'A SaaS or B2B product that has grown powerful and hard to use',
  'A startup turning a complex idea into a first product people understand',
  'An enterprise platform whose workflows have outgrown their interface',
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
            <p className="mt-8 max-w-2xl text-lg font-normal !leading-relaxed text-[var(--text-secondary)] md:text-xl">
              Priyankar P is an independent, product-first design studio —
              deliberately. The person you brief is the person who does the
              strategy, the UX, the interface and, where the engagement
              includes it, the frontend build. No account layers, no handoffs,
              no juniors learning on your budget.
            </p>
          </Fade>
        </div>
      </section>

      {/* beliefs */}
      <section className="border-t border-[var(--border)] bg-white px-5 py-16 md:px-12 md:py-24" aria-labelledby="beliefs-heading">
        <div className="mx-auto max-w-[1400px]">
          <Fade>
            <p className="rail-label text-[var(--text-muted)]">What the studio believes</p>
            <h2 id="beliefs-heading" className="display-sec mt-8 max-w-3xl !normal-case text-[var(--ink)]">
              Good design removes unnecessary complexity.
            </h2>
          </Fade>
          <div className="mt-14 grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-3">
            {beliefs.map((b, i) => (
              <Fade key={b.t} delay={i * 0.06} className="bg-white">
                <div className="flex h-full flex-col p-8 md:p-10">
                  <span className="index-num text-xl text-[var(--brand)]">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-4 text-xl font-bold !leading-[1.25] tracking-[-0.01em] text-[var(--ink)]">
                    {b.t}
                  </h3>
                  <p className="mt-3 text-sm font-normal !leading-relaxed text-[var(--text-secondary)]">
                    {b.d}
                  </p>
                </div>
              </Fade>
            ))}
          </div>
        </div>
      </section>

      {/* how it works */}
      <section className="border-t border-[var(--border)] bg-[var(--bg-primary)] px-5 py-16 md:px-12 md:py-24" aria-labelledby="how-heading">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12">
          <Fade className="md:col-span-4">
            <p className="rail-label text-[var(--text-muted)]">How it works</p>
            <h2 id="how-heading" className="mt-8 text-3xl font-bold !leading-[1.1] tracking-[-0.02em] text-[var(--ink)] md:text-4xl">
              Research → thinking → design → validation → delivery.
            </h2>
            <Link to="/approach" className="u-link mt-8 inline-block text-sm font-semibold text-[var(--brand)]">
              The approach in detail →
            </Link>
          </Fade>
          <Fade delay={0.1} className="md:col-span-8">
            <ol className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {how.map(([t, d], i) => (
                <li key={t} className="flex items-baseline gap-6 py-5">
                  <span className="index-num w-10 shrink-0 text-lg text-[var(--text-muted)]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="w-32 shrink-0 text-base font-bold text-[var(--ink)]">{t}</span>
                  <span className="text-sm font-normal !leading-relaxed text-[var(--text-secondary)]">{d}</span>
                </li>
              ))}
            </ol>
          </Fade>
        </div>
      </section>

      {/* fit + CTA */}
      <section className="border-t border-[var(--border)] bg-white px-5 py-16 md:px-12 md:py-24" aria-labelledby="fit-heading">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12">
          <Fade className="md:col-span-5">
            <p className="rail-label text-[var(--text-muted)]">Good fit</p>
            <h2 id="fit-heading" className="mt-8 text-3xl font-bold !leading-[1.1] tracking-[-0.02em] text-[var(--ink)] md:text-4xl">
              The work goes best when…
            </h2>
          </Fade>
          <Fade delay={0.1} className="md:col-span-7">
            <ul className="space-y-5">
              {fit.map((f) => (
                <li key={f} className="flex gap-4 border-t border-[var(--border)] pt-5 text-base font-medium !leading-relaxed text-[var(--ink)]">
                  <span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[var(--brand)]" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/contact" className="btn-pill justify-center">
                Start a project <span aria-hidden>→</span>
              </Link>
              <Link to="/work" className="btn-ghost justify-center">
                View work <span aria-hidden>→</span>
              </Link>
            </div>
          </Fade>
        </div>
      </section>
    </Layout>
  )
}
