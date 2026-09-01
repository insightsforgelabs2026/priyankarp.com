import { useEffect } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
import { Fade } from '@/components/anim'

const stages = [
  {
    n: '01',
    name: 'Discover',
    desc: 'Understand users, business goals, product context and constraints before a single pixel moves.',
    artifacts: 'Research findings · audits · context maps',
    example: {
      text: 'DawnPulse began with an audit of incumbent analytics tools and interviews with the operators who use them. Framework First began with a review of competing academies — the gap was consistent: content everywhere, judgment nowhere.',
      to: '/work/dawnpulse',
      label: 'See it in DawnPulse',
    },
  },
  {
    n: '02',
    name: 'Define',
    desc: 'Identify the problems, opportunities, journeys and priorities — and state the right problem plainly enough to build against.',
    artifacts: 'Problem definition · jobs-to-be-done · priorities',
    example: {
      text: 'For DawnPulse, definition meant one constraint the whole product could be designed against: the day’s insight as a sixty-second read. For Framework First, it meant validating the four-stage framing before any design work began.',
      to: '/work/frameworkfirst',
      label: 'See it in Framework First',
    },
  },
  {
    n: '03',
    name: 'Explore',
    desc: 'Create information architecture, user flows, concepts and wireframes — in volume, without preciousness.',
    artifacts: 'Information architecture · user flows · wireframes',
    example: {
      text: 'Briefing layouts, ingestion flows and site narratives were sketched and discarded until the sixty-second read held up on a phone. Stage-based navigation and course patterns were wireframed until the four-stage structure carried real browsing.',
      to: '/work/dawnpulse',
      label: 'See the exploration',
    },
  },
  {
    n: '04',
    name: 'Design',
    desc: 'Create the interaction, UI, prototypes and systems — designed in tight feedback loops, not in a vacuum.',
    artifacts: 'Interaction design · product UI · prototypes',
    example: {
      text: 'DawnPulse’s narrative-first UX and dawn-inspired identity demonstrate the product promise before a feature is explained. Framework First’s blueprint-inspired language positions it as a practitioner’s reference, not a course marketplace.',
      to: '/work/frameworkfirst',
      label: 'See the design',
    },
  },
  {
    n: '05',
    name: 'Validate',
    desc: 'Test assumptions, usability and design decisions with realistic prototypes — the risk gets prototyped, not the whole product.',
    artifacts: 'Prototype tests · usability findings · refinements',
    example: {
      text: 'DawnPulse prototypes were reviewed with the founding team and pilot users until first-time readers parsed every screen unaided. Framework First’s catalog was tested against one measure: the right stage for a real problem, found in under thirty seconds.',
      to: '/work/dawnpulse',
      label: 'See the validation',
    },
  },
  {
    n: '06',
    name: 'Deliver',
    desc: 'Prepare scalable, production-ready design and handoff — documented so the team extends the system without design debt.',
    artifacts: 'Design system · component library · documentation',
    example: {
      text: 'Both engagements shipped as systems: brand guidelines, marketing site, product UI and a component library the team can scale without redesigning.',
      to: '/work',
      label: 'See what shipped',
    },
  },
]

const expectations = [
  ['Direct communication', 'You talk to the person doing the work — always. Answers come from the decision-maker, not through a relay.'],
  ['Visible progress', 'Regular walkthroughs of real work-in-progress, not status decks. You watch the design form.'],
  ['Decisions with reasons', 'Every significant choice arrives with the thinking behind it, so your team can defend it long after the engagement ends.'],
  ['Honest scope', 'If something is out of scope — or simply a bad idea — you hear it early, not on an invoice.'],
]

/**
 * Approach — the studio's working method, told with real examples
 * from the two documented engagements. No claimed research or
 * validation beyond what the case studies support.
 */
export default function ApproachPage() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <Layout>
      <PageHero
        eyebrow="Our approach"
        title={
          <>
            We don’t start <span className="accent-text">with screens.</span>
          </>
        }
        lede="We start with the problem — and nothing moves to design until the problem is understood well enough to build against. Six stages, one loop, no black box."
        variant="left"
      />

      {/* the six stages, with real examples */}
      <section className="bg-white px-5 py-20 md:px-10 md:py-28" aria-label="The six stages">
        <div className="mx-auto max-w-6xl">
          {stages.map((s, i) => (
            <Fade key={s.n}>
              <div
                className={`grid grid-cols-1 gap-10 py-14 md:grid-cols-12 md:py-16 ${
                  i > 0 ? 'border-t border-[var(--line)]' : ''
                }`}
              >
                <div className="md:col-span-5">
                  <span className="text-sm font-extrabold text-[var(--paper-faint)]">{s.n}</span>
                  <h2 className="mt-3 text-3xl font-bold !leading-[1.15] tracking-[-0.01em] text-[var(--ink)] md:text-4xl">
                    {s.name}
                  </h2>
                  <p className="mt-4 max-w-md text-base font-normal !leading-relaxed text-[var(--paper-dim)]">
                    {s.desc}
                  </p>
                  <p className="mt-5 text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--paper-faint)]">
                    {s.artifacts}
                  </p>
                </div>
                <div className="md:col-span-7">
                  <div className="h-full rounded-2xl border border-[var(--line)] bg-[var(--bg-secondary)] p-7 md:p-8">
                    <p className="eyebrow text-[var(--paper-faint)]">In practice</p>
                    <p className="mt-4 text-sm font-normal !leading-relaxed text-[var(--paper-dim)] md:text-[15px]">
                      {s.example.text}
                    </p>
                    <Link to={s.example.to} className="link-tertiary mt-5 !text-[13px]">
                      {s.example.label} <span aria-hidden>→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </Fade>
          ))}
        </div>
      </section>

      {/* the loop */}
      <section className="bg-[var(--bg-inverse)] px-5 py-20 text-[var(--on-dark)] md:px-10 md:py-28" aria-labelledby="loop-heading">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-12">
          <Fade className="md:col-span-7">
            <p className="eyebrow text-[var(--on-dark-faint)]">Why it works</p>
            <h2 id="loop-heading" className="mt-6 max-w-xl text-3xl font-bold !leading-[1.12] tracking-[-0.01em] md:text-5xl">
              Iterative by design —{' '}
              <span className="accent-text-on-dark">not a straight line.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base font-normal !leading-relaxed text-[var(--on-dark-dim)]">
              Inside every stage the same loop runs: understand → explore →
              test → refine. Wrong answers surface early, when they are cheap.
              Progress is visible weekly — never saved for a big reveal.
            </p>
          </Fade>
          <Fade delay={0.1} className="md:col-span-5">
            <ol className="space-y-0">
              {['Understand', 'Explore', 'Test', 'Refine'].map((s, i) => (
                <li key={s} className="flex items-center gap-5 border-t border-[var(--on-dark-line)] py-5 last:border-b">
                  <span className="text-[12px] font-extrabold text-[var(--on-dark-faint)]">0{i + 1}</span>
                  <span className="text-xl font-bold text-[var(--on-dark)]">{s}</span>
                  {i < 3 && <span aria-hidden className="ml-auto text-[var(--on-dark-dim)]">↓</span>}
                  {i === 3 && <span aria-hidden className="ml-auto accent-text-on-dark">↺</span>}
                </li>
              ))}
            </ol>
          </Fade>
        </div>
      </section>

      {/* what you can expect */}
      <section className="bg-[var(--bg-secondary)] px-5 py-20 md:px-10 md:py-28" aria-labelledby="expect-heading">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 md:grid-cols-2">
          <Fade>
            <p className="eyebrow text-[var(--paper-faint)]">What you can expect</p>
            <h2 id="expect-heading" className="mt-5 text-3xl font-bold !leading-[1.1] tracking-[-0.01em] text-[var(--ink)] md:text-5xl">
              No black box. No surprises.
            </h2>
            <Link to="/contact" className="btn-pill mt-9">
              Start a Project <span aria-hidden>→</span>
            </Link>
          </Fade>
          <Fade delay={0.1}>
            <ul className="space-y-5">
              {expectations.map(([t, d]) => (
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
    </Layout>
  )
}
