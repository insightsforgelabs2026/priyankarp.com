import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const ways = [
  {
    n: '01',
    title: 'Audit',
    body: 'Understand what’s wrong. A senior review of what exists: what’s working, what’s quietly costing you users, and a prioritized plan for what to fix first.',
  },
  {
    n: '02',
    title: 'Project',
    body: 'Design the solution. Defined work with a written scope: deliverables, timeline and commercials agreed before anything starts. The right shape for a redesign, an MVP or a launch.',
  },
  {
    n: '03',
    title: 'Partnership',
    body: 'Keep improving the product. Ongoing senior design ownership: continuous product design, decision-making and delivery — embedded with your team or alongside it, month to month.',
  },
]

/** ENGAGEMENT. Choose the level of support needed. */
export default function WaysToWork() {
  return (
    <section id="ways-to-work" className="scroll-mt-24 px-5 py-16 md:px-10 md:py-24" aria-labelledby="ways-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label">Engagement</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="ways-heading" className="t-sec mt-8 max-w-xl text-[var(--ink)]">
            Choose the level of support you need
          </h2>
        </Reveal>
        <ol className="mt-12 border-t border-[var(--border)]">
          {ways.map((w, i) => (
            <Reveal as="li" key={w.n} delay={i * 50} className="grid grid-cols-1 gap-3 border-b border-[var(--border)] py-8 md:grid-cols-11 md:gap-8">
              <h3 className="t-sub text-[var(--ink)] md:col-span-4">{w.title}</h3>
              <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)] md:col-span-7">{w.body}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={160}>
          <Link to="/contact" className="btn mt-10">
            Start a Project
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
