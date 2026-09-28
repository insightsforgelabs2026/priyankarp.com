import { Reveal } from '@/components/Reveal'

const problems = [
  {
    n: '01',
    title: 'The product is powerful, but using it feels like work',
    body: 'Every release adds capability and subtracts clarity. Users need training to do things that should be obvious, and support carries the cost.',
  },
  {
    n: '02',
    title: 'The interface hasn’t kept up with the ambition',
    body: 'The product outgrew its original design. Screens accumulate, patterns drift, and every new feature costs more to design and build than the last.',
  },
  {
    n: '03',
    title: 'AI features users don’t trust or understand',
    body: 'The capability is real, but the experience around it isn’t. Users can’t tell what the AI did, why, or what to do when it’s wrong.',
  },
  {
    n: '04',
    title: 'Design decisions stall without senior ownership',
    body: 'Reviews multiply, opinions circulate, nothing resolves. The team needs one senior designer who can decide, explain and carry it through.',
  },
]

/** 03 — PROBLEMS WE SOLVE. Editorial numbered rows, not cards. */
export default function Problems() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="problems-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label"><span className="n">03</span> Problems we solve</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="problems-heading" className="t-sec mt-8 max-w-2xl text-[var(--ink)]">
            The problems that bring teams here
          </h2>
        </Reveal>
        <ol className="mt-12 border-t border-[var(--border)]">
          {problems.map((p, i) => (
            <Reveal as="li" key={p.n} delay={i * 60} className="grid grid-cols-1 gap-3 border-b border-[var(--border)] py-8 md:grid-cols-12 md:gap-8">
              <span className="t-meta text-[var(--brand)] md:col-span-1">{p.n}</span>
              <h3 className="t-sub text-[var(--ink)] md:col-span-5">{p.title}</h3>
              <p className="text-[15px] leading-relaxed text-[var(--text-secondary)] md:col-span-6">{p.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
