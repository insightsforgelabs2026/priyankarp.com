import { Reveal } from '@/components/Reveal'

const problems = [
  {
    n: '01',
    title: 'The product is powerful, but using it feels like work',
    body: 'Every release adds capability and subtracts clarity. Users need training to do things that should be obvious, and support carries the cost.',
    solution: 'Product design that restructures the experience around the user’s actual jobs — audited, redesigned and validated with real users.',
  },
  {
    n: '02',
    title: 'The interface hasn’t kept up with the ambition',
    body: 'The product outgrew its original design. Screens accumulate, patterns drift, and every new feature costs more to design and build than the last.',
    solution: 'A design system and information architecture built to scale — so the hundredth screen is as considered as the first.',
  },
  {
    n: '03',
    title: 'AI features users don’t trust or understand',
    body: 'The capability is real, but the experience around it isn’t. Users can’t tell what the AI did, why, or what to do when it’s wrong.',
    solution: 'AI product design built on transparency, feedback and control — interfaces where the human stays in charge of the decision.',
  },
  {
    n: '04',
    title: 'Design decisions stall without senior ownership',
    body: 'Reviews multiply, opinions circulate, nothing resolves. The team needs one senior designer who can decide, explain and carry it through.',
    solution: 'A design partnership: senior ownership of the decisions, embedded with your team, accountable for the outcome.',
  },
]

/** 03 — PROBLEMS WE SOLVE. Each problem paired with its design solution. */
export default function Problems() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="problems-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label"><span className="n">03</span> Problems → Solutions</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="problems-heading" className="t-sec mt-8 max-w-2xl text-[var(--ink)]">
            The problems that bring teams here
          </h2>
        </Reveal>
        <ol className="mt-12 border-t border-[var(--border)]">
          {problems.map((p, i) => (
            <Reveal as="li" key={p.n} delay={i * 60} className="grid grid-cols-1 gap-4 border-b border-[var(--border)] py-9 md:grid-cols-12 md:gap-8">
              <span className="t-meta text-[var(--brand)] md:col-span-1">{p.n}</span>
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
