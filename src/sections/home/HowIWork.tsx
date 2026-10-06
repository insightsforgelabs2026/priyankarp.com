import { Reveal } from '@/components/Reveal'

const steps = [
  {
    n: '01',
    t: 'Start with a conversation',
    d: 'A short call about the product, the problem and what success looks like. If it’s not a fit, I say so.',
  },
  {
    n: '02',
    t: 'Scope the work precisely',
    d: 'A written proposal with deliverables, timeline and price — no open-ended retainers by default.',
  },
  {
    n: '03',
    t: 'Design in weekly cycles',
    d: 'You see work in progress every week and steer it — no big reveal at the end.',
  },
  {
    n: '04',
    t: 'Deliver something usable',
    d: 'Design files, a working frontend, or both — documented so your team can carry it forward.',
  },
]

/** HOW I WORK. Practical engagement steps, compact horizontal strip. */
export default function HowIWork() {
  return (
    <section className="px-5 py-20 md:px-10 md:py-32" aria-labelledby="how-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label">How I work</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="how-heading" className="t-sec mt-8 max-w-xl text-[var(--ink)]">
            A clear engagement, from first call to handoff.
          </h2>
        </Reveal>
        <ol className="mt-12 border-t border-[var(--border)]">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 70} className="border-b border-[var(--border)]">
              <div className="grid grid-cols-1 gap-3 py-8 md:grid-cols-12 md:items-baseline md:gap-8">
                <span className="t-meta font-bold tabular-nums text-[var(--brand)] md:col-span-1">{s.n}</span>
                <h3 className="text-lg font-semibold tracking-[-0.01em] text-[var(--ink)] md:col-span-4">{s.t}</h3>
                <p className="text-sm text-[var(--text-secondary)] md:col-span-7">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
