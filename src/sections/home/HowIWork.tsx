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
        <ol className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 border-t border-[var(--border)] pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 70}>
              <span className="inline-block bg-[var(--lime)] px-2 py-1 text-xs font-bold tracking-[0.08em] text-[var(--ink)]">
                {s.n}
              </span>
              <h3 className="mt-4 text-lg font-semibold tracking-[-0.01em] text-[var(--ink)]">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
