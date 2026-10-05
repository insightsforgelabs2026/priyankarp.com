import { Reveal } from '@/components/Reveal'

const steps = [
  { n: '01', t: 'Understand', d: 'Clarify the product, users, business goals and current challenges.' },
  { n: '02', t: 'Structure', d: 'Organise information, priorities and user journeys.' },
  { n: '03', t: 'Design', d: 'Develop and refine the interface, interactions and design system.' },
  { n: '04', t: 'Prepare for delivery', d: 'Work through implementation details and collaborate on a practical handoff.' },
]

/** 07 — APPROACH. One horizontal composition, minimal copy, diagrammed. */
export default function Approach() {
  return (
    <section className="bg-[var(--surface)] px-5 py-20 md:px-10 md:py-32" aria-labelledby="approach-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label">Process</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="approach-heading" className="t-sec mt-8 max-w-xl text-[var(--ink)]">
            From complexity to clarity.
          </h2>
        </Reveal>
        <ol className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 70} className="border-t-2 border-[var(--brand)] pt-5">
              <h3 className="text-lg font-semibold tracking-[-0.01em] text-[var(--ink)]">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
