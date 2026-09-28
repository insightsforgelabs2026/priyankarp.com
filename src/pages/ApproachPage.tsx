import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
import FinalCta from '@/sections/home/FinalCta'
import { Reveal } from '@/components/Reveal'

const steps = [
  {
    n: '01',
    t: 'Understand',
    d: 'The product, users, business goals and constraints, before any screen is drawn. Incumbent audits, operator interviews and a close read of the existing experience come first.',
  },
  {
    n: '02',
    t: 'Structure',
    d: 'The real problem, stated plainly enough to build against — then the information architecture, critical events and flows designed around it.',
  },
  {
    n: '03',
    t: 'Design',
    d: 'Flows, interactions, interfaces and the system behind them. Concepts are explored cheaply and early; the wrong answers are surfaced before they get expensive.',
  },
  {
    n: '04',
    t: 'Validate',
    d: 'Prototype, test, refine — before anyone commits to build. The quality bar is concrete: first-time users parse it unaided, or it gets redesigned, not documented.',
  },
]

/** Approach — the working method, minimal and credible. */
export default function ApproachPage() {
  return (
    <Layout>
      <PageHero
        label="Approach"
        title="Understand first. Design second."
        lede="A senior-led method from uncertainty to clarity. Four stages, no ceremony — each one exists to de-risk the next."
      />
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="stages-heading">
        <h2 id="stages-heading" className="sr-only">The four stages</h2>
        <ol className="mx-auto max-w-[1440px] border-t border-[var(--border)]">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 50} className="grid grid-cols-1 gap-3 border-b border-[var(--border)] py-10 md:grid-cols-12 md:gap-8">
              <span className="t-meta text-[var(--brand)] md:col-span-1">{s.n}</span>
              <h3 className="t-sub text-[var(--ink)] md:col-span-4">{s.t}</h3>
              <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)] md:col-span-7">{s.d}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mx-auto max-w-[1440px]">
          <p className="mt-12 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
            The same method runs inside every engagement, from a focused audit to an end-to-end product design. See it applied in the{' '}
            <Link to="/work" className="u-link font-bold text-[var(--brand)]">case studies</Link>.
          </p>
        </Reveal>
      </section>
      <FinalCta />
    </Layout>
  )
}
