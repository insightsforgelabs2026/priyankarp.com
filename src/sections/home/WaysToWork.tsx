import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const ways = [
  {
    n: '01',
    title: 'UX Audit',
    body: 'A senior review of what exists: what’s working, what’s quietly costing you users, and a prioritized plan for what to fix first. Runs in weeks, ends in decisions.',
  },
  {
    n: '02',
    title: 'Project',
    body: 'Defined work with a written scope: deliverables, timeline and commercials agreed before anything starts. The right shape for a redesign, an MVP or a launch.',
  },
  {
    n: '03',
    title: 'Design Partner',
    body: 'Ongoing senior design ownership: continuous product design, decision-making and delivery — embedded with your team or alongside it, month to month. Design + Build when implementation is included.',
  },
]

/** 10 — WAYS TO WORK. The genuine engagement shapes. */
export default function WaysToWork() {
  return (
    <section id="ways-to-work" className="scroll-mt-24 px-5 py-16 md:px-10 md:py-24" aria-labelledby="ways-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label"><span className="n">09</span> Ways to work</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="ways-heading" className="t-sec mt-8 max-w-xl text-[var(--ink)]">
            Three ways to engage
          </h2>
        </Reveal>
        <ol className="mt-12 border-t border-[var(--border)]">
          {ways.map((w, i) => (
            <Reveal as="li" key={w.n} delay={i * 50} className="grid grid-cols-1 gap-3 border-b border-[var(--border)] py-8 md:grid-cols-12 md:gap-8">
              <span className="t-meta text-[var(--brand)] md:col-span-1">{w.n}</span>
              <h3 className="t-sub text-[var(--ink)] md:col-span-4">{w.title}</h3>
              <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)] md:col-span-7">{w.body}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={160}>
          <Link to="/contact" className="u-link mt-10 inline-block text-sm font-bold text-[var(--brand)]">
            Discuss your project →
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
