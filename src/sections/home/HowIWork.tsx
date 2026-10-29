import { Reveal } from '@/components/Reveal'
import { Link } from 'react-router'

const steps = [
  {
    n: '01',
    t: 'Kickoff',
    d: 'You give me product access, analytics, and your support log.',
  },
  {
    n: '02',
    t: 'Diagnosis',
    d: 'I map the workflows and document every failure point.',
  },
  {
    n: '03',
    t: 'Walkthrough',
    d: 'We review the findings together; you challenge anything.',
  },
  {
    n: '04',
    t: 'Handover',
    d: 'A ranked fix list with effort estimates — yours to keep.',
  },
]

/** HOW THE DIAGNOSTIC RUNS — four steps, no theatre. */
export default function HowIWork() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="how-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="t-meta text-[var(--brand)]">How it works</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="how-heading" className="t-sec mt-6 max-w-xl text-[var(--ink)]">
            Four steps, two weeks, no surprises.
          </h2>
        </Reveal>
        <ol className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 70} className="pt-6">
              <h3 className="t-sub text-[var(--ink)]">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{s.d}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={200}>
          <p className="mt-10 text-[15px] text-[var(--text-secondary)]">
            <Link to="/process" className="u-link font-semibold text-[var(--brand)]">
              The full engagement process →
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
