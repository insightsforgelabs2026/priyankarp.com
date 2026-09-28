import { Reveal } from '@/components/Reveal'

const problems = [
  {
    title: 'Product clarity',
    body: 'The product is powerful, but using it feels like work. Every release adds capability and subtracts clarity.',
    solution: 'Product strategy + UX',
  },
  {
    title: 'AI adoption',
    body: 'The capability is real, but the experience around it isn’t. Users can’t tell what the AI did, why, or what to do when it’s wrong.',
    solution: 'Human-AI experience design',
  },
  {
    title: 'SaaS growth',
    body: 'The product outgrew its original design. Screens accumulate, patterns drift, and every new feature costs more than the last.',
    solution: 'Product experience audits',
  },
  {
    title: 'Scaling complexity',
    body: 'Teams ship fast and the interface can’t keep up. The hundredth screen needs to be as considered as the first.',
    solution: 'Design systems',
  },
]

/** PROBLEM → SOLUTION. Each problem paired with its design answer. */
export default function Problems() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="problems-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label">Problem → Solution</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="problems-heading" className="t-sec mt-8 max-w-2xl text-[var(--ink)]">
            Good products solve problems. Great experiences make them easier to solve.
          </h2>
        </Reveal>
        <ol className="mt-12 border-t border-[var(--border)]">
          {problems.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 60} className="grid grid-cols-1 gap-4 border-b border-[var(--border)] py-9 md:grid-cols-11 md:gap-8">
              <div className="md:col-span-5">
                <h3 className="t-sub text-[var(--ink)]">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">{p.body}</p>
              </div>
              <div className="border-l-2 border-[var(--brand)] pl-5 md:col-span-6">
                <h4 className="t-meta text-[var(--text-muted)]">The design answer</h4>
                <p className="mt-2 text-[15px] font-semibold leading-relaxed text-[var(--ink)]">{p.solution}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
