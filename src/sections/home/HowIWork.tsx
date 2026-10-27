import { Reveal } from '@/components/Reveal'
import { Link } from 'react-router'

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
    t: 'Design',
    d: 'Information architecture, user flows and refined interfaces — reviewed with you weekly as they take shape.',
  },
  {
    n: '04',
    t: 'Deliver',
    d: 'A documented design system and developer-ready handoff, so your team can build and carry it forward.',
  },
]

/** HOW I WORK. Editorial steps — display numerals over hairline rules. */
export default function HowIWork() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="how-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="t-meta text-[var(--brand)]">How I work</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="how-heading" className="t-sec mt-6 max-w-xl text-[var(--ink)]">
            A clear engagement, from first call to handoff.
          </h2>
        </Reveal>
        <ol className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 70} className="border-t-[1.5px] border-[var(--ink)] pt-6">
              <h3 className="t-sub text-[var(--ink)]">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{s.d}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={200}>
          <p className="mt-10 text-[15px] text-[var(--text-secondary)]">
            <Link to="/about" className="u-link font-semibold text-[var(--brand)]">
              More about the process →
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
