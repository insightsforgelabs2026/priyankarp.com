import { Reveal } from '@/components/Reveal'

const steps = [
  {
    n: '01',
    t: 'Discover',
    d: 'A short call about the product, the problem and what success looks like. If it’s not a fit, I say so.',
  },
  {
    n: '02',
    t: 'Define',
    d: 'A written scope with deliverables, timeline and price — agreed before anything starts, no open-ended retainers.',
  },
  {
    n: '03',
    t: 'Structure',
    d: 'User journeys, information architecture and wireframes — the shape of the product, reviewed with you weekly.',
  },
  {
    n: '04',
    t: 'Design',
    d: 'Final interfaces, a working frontend, or both — documented so your team can carry it forward.',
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
              <h3 className="text-lg font-semibold tracking-[-0.01em] text-[var(--ink)]">{s.t}</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
