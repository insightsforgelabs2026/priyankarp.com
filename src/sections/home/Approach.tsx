import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const steps = [
  { n: '01', t: 'Understand', d: 'The product, the users, the business and the constraints — before any screen is drawn.' },
  { n: '02', t: 'Structure', d: 'The real problem defined, and the information architecture built around it.' },
  { n: '03', t: 'Design', d: 'Flows, interactions, interfaces and the system behind them.' },
  { n: '04', t: 'Validate', d: 'Prototyped and tested, refined until first-time users parse it unaided.' },
]

/** 06 — APPROACH. One horizontal composition, minimal copy. */
export default function Approach() {
  return (
    <section className="bg-[var(--surface)] px-5 py-16 md:px-10 md:py-24" aria-labelledby="approach-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label"><span className="n">07</span> Approach</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="approach-heading" className="t-sec mt-8 max-w-xl text-[var(--ink)]">
            Understand first. Design second.
          </h2>
        </Reveal>
        <ol className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 70} className="border-t-2 border-[var(--brand)] pt-5">
              <h3 className="text-lg font-extrabold tracking-[-0.01em] text-[var(--ink)]">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{s.d}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={200}>
          <Link to="/approach" className="u-link mt-10 inline-block text-sm font-bold text-[var(--brand)]">
            The approach in detail →
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
