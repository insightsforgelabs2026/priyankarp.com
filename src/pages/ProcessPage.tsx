import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
import { Reveal } from '@/components/Reveal'

const stages = [
  {
    n: '01',
    name: 'Discover',
    title: 'Understand the problem before touching the interface.',
    body: 'Stakeholder conversations, product walkthroughs, analytics and support signals. The goal is to see the product the way the business sees it — and the way users actually struggle with it.',
    points: ['Stakeholder & user inputs', 'Product and data review', 'Problem definition in writing'],
  },
  {
    n: '02',
    name: 'Define',
    title: 'Agree on what success looks like, in plain language.',
    body: 'The findings become a scoped brief: the workflows that matter, the users they serve, and the measures that tell us the design worked. Everyone signs off on the same problem before solutions start.',
    points: ['Prioritised problem list', 'Success criteria', 'Written scope, no ambiguity'],
  },
  {
    n: '03',
    name: 'Structure',
    title: 'Workflows, information architecture and wireframes before pixels.',
    body: 'The agreed problems become structure: the three-to-five core workflows, the information architecture behind them, and wireframes that prove the flow carries real work before any visual design begins.',
    points: ['Information architecture', 'Core user flows', 'Wireframes tested against real tasks'],
  },
  {
    n: '04',
    name: 'Design',
    title: 'Interfaces, prototypes and systems your engineers can build from.',
    body: 'High-fidelity UI, interaction details and a component system — developed, tested and refined, then delivered as developer-ready specifications with build support through launch.',
    points: ['High-fidelity UI & prototypes', 'Design system components', 'Developer-ready specifications'],
  },
]

/** Process — master brief §8. Four stages: Discover, Define, Structure, Design. */
export default function ProcessPage() {
  return (
    <Layout>
      <PageHero
        banner="process"
        label="Process"
        title="A clear process. Direct collaboration."
        lede="Start with the problem, agree on priorities and develop the right solution through focused collaboration."
      />

      <section className="px-5 py-14 md:px-10 md:py-20" aria-label="The four stages">
        <div className="mx-auto max-w-[1360px]">
          <ol className="space-y-0">
            {stages.map((s, i) => (
              <li key={s.n}>
                <Reveal delay={i * 60}>
                  <div className="grid grid-cols-1 gap-6 border-t border-[var(--border)] py-10 md:grid-cols-12 md:gap-10 md:py-14">
                    <div className="md:col-span-3">
                      <p className="t-meta text-[var(--brand)]">{s.n}</p>
                      <h2 className="t-sub mt-3 text-[var(--ink)]">{s.name}</h2>
                    </div>
                    <div className="md:col-span-5">
                      <h3 className="text-[19px] font-semibold leading-snug text-[var(--ink)]">{s.title}</h3>
                      <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">{s.body}</p>
                    </div>
                    <div className="md:col-span-4">
                      <p className="t-meta text-[var(--text-muted)]">What you get</p>
                      <ul className="mt-4 space-y-2.5">
                        {s.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2.5 text-[15px] text-[var(--text-secondary)]">
                            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20 md:px-10 md:pb-28" aria-labelledby="process-cta">
        <div className="mx-auto max-w-[1360px] border-t border-[var(--border)] pt-14">
          <Reveal>
            <h2 id="process-cta" className="t-sec max-w-2xl text-[var(--ink)]">
              Want to see how this applies to your product?
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/contact" className="btn">Start a project</Link>
              <Link
                to="/work"
                className="u-link inline-flex items-center gap-2 text-[0.95rem] font-semibold text-[var(--ink)]"
              >
                See the work this process produced →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  )
}
