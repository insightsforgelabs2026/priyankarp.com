import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const ways = [
  {
    n: '01',
    title: 'Project',
    body: 'Defined work with a written scope: deliverables, timeline and commercials agreed before anything starts. The right shape for a redesign, an MVP or a launch.',
  },
  {
    n: '02',
    title: 'Partnership',
    body: 'Ongoing senior design support, month to month. Continuous product design, decision-making and delivery without the cost of a senior hire.',
  },
  {
    n: '03',
    title: 'Embedded',
    body: 'Working inside your existing team: your rituals, your tools, your roadmap — with senior design ownership added to it.',
  },
  {
    n: '04',
    title: 'Design + Build',
    body: 'Design carried through to front-end implementation, in the same hands. Nothing lost between the design file and the shipped screen.',
  },
]

/** WAYS TO WORK — the four genuine engagement models. */
export default function WaysToWork() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="ways-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label"><span className="n">09</span> Ways to work</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="ways-heading" className="t-sec mt-8 max-w-xl text-[var(--ink)]">
            Four ways to engage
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
