import { Reveal } from '@/components/Reveal'

const differentiators = [
  {
    t: 'Direct founder involvement',
    d: 'Work directly with the person shaping the design, decisions and delivery.',
  },
  {
    t: 'Product thinking beyond visuals',
    d: 'Focus on user needs, information architecture and workflows — not just the appearance of the interface.',
  },
  {
    t: 'Design through to development',
    d: 'Connect design decisions with implementation to help create more consistent digital experiences.',
  },
]

/** WHAT SETS THIS STUDIO APART. Editorial rows, not marketing cards. */
export default function About() {
  return (
    <section className="bg-[var(--surface)] px-5 py-20 md:px-10 md:py-32" aria-labelledby="apart-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label">The studio</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="apart-heading" className="t-sec mt-8 max-w-xl text-[var(--ink)]">
            What sets this studio apart
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Good design requires more than attractive screens. It takes product understanding, sound decisions and
            attention to how the experience works in practice.
          </p>
        </Reveal>
        <ol className="mt-12">
          {differentiators.map((p, i) => (
            <Reveal
              as="li"
              key={p.t}
              delay={i * 60}
              className="grid grid-cols-1 gap-2 border-t border-[var(--border)] py-8 last:border-b md:grid-cols-11 md:gap-8"
            >
              <h3 className="text-lg font-semibold tracking-[-0.01em] text-[var(--ink)] md:col-span-5">{p.t}</h3>
              <p className="max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)] md:col-span-6">{p.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
