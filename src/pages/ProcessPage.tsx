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
    title: 'Organise complexity into a clear architecture.',
    body: 'Information architecture, user flows and wireframes. This is where complex products get simpler — before any visual design, the structure has to carry the weight of real workflows.',
    points: ['Information architecture', 'Key user flows', 'Wireframes of core screens'],
  },
  {
    n: '04',
    name: 'Design',
    title: 'High-fidelity interfaces your engineers can build from.',
    body: 'Visual design, interaction details and a component system, delivered developer-ready. I stay involved through the build so what ships matches what was designed.',
    points: ['High-fidelity UI design', 'Design system components', 'Interaction and state details'],
  },
  {
    n: '05',
    name: 'Deliver',
    title: 'Ship it, check it, and leave the team self-sufficient.',
    body: 'I stay involved through the build so what ships matches what was designed. After launch we review the result against the success criteria agreed in Define — and you keep a documented system your team can extend without me.',
    points: ['Build support to launch', 'Post-launch review vs. success criteria', 'Handover documentation'],
  },
]

/** Process — how an engagement runs, in five stages. Static, legible, no theatre. */
export default function ProcessPage() {
  return (
    <Layout>
      <PageHero
        banner="process"
        label="Process"
        title="A clear process is what makes the work predictable."
        lede="Every engagement runs through the same five stages — so you always know what happens next, what you’ll receive, and when."
      />

      <section className="px-5 py-14 md:px-10 md:py-20" aria-label="The five stages">
        <div className="mx-auto max-w-[1440px]">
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
        <div className="mx-auto max-w-[1440px] border-t border-[var(--border)] pt-14">
          <Reveal>
            <h2 id="process-cta" className="t-sec max-w-2xl text-[var(--ink)]">
              Want to see how this applies to your product?
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/contact" className="btn">Discuss your project</Link>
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
