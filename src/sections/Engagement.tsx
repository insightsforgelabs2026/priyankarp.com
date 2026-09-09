import { Link } from 'react-router'
import { Fade } from '@/components/anim'

export const engagementModels = [
  {
    n: '01',
    title: 'Project',
    desc: 'A defined scope with a clear start, finish and deliverables — a new brand, a website, a product redesign. Outcomes and timeline agreed in writing before work begins.',
    best: 'Best for: defined projects with a clear finish line.',
    econ: 'Fixed scope, fixed quote — the price is agreed before work begins, and it doesn’t drift.',
  },
  {
    n: '02',
    title: 'Partnership',
    desc: 'Ongoing senior design support — brand, product and digital handled as one continuous relationship rather than a series of briefs.',
    best: 'Best for: companies that need a senior design function without building one.',
    econ: 'A flat monthly retainer — senior design capacity without a senior hire’s salary, notice period or overhead.',
  },
  {
    n: '03',
    title: 'Embedded',
    desc: 'Working inside your existing team — alongside your engineers, product managers and stakeholders, at your cadence, in your tools.',
    best: 'Best for: product teams that need senior design capacity in the room.',
    econ: 'A weekly day-rate, billed on actuals — scale up for a push, scale down when it’s done.',
  },
  {
    n: '04',
    title: 'Design + Build',
    desc: 'Design carried through to frontend implementation — the same hand designs it and builds it, so the shipped result matches the design exactly.',
    best: 'Best for: clients who need design and frontend implementation from one accountable source.',
    econ: 'One quote, one accountable hand — no design-to-development handoff tax, no two agencies blaming each other.',
  },
]

export default function Engagement() {
  return (
    <section
      className="bg-[var(--navy)] px-5 py-16 md:px-12 md:py-24"
      aria-labelledby="engagement-heading"
    >
      <div className="mx-auto max-w-[1400px]">
        <Fade>
          <p className="rail-label">Engagement models</p>
          <h2 id="engagement-heading" className="display-sec mt-10 max-w-3xl">
            Ways to work together.
          </h2>
          <p className="mt-5 max-w-xl text-sm font-normal !leading-relaxed text-[var(--paper-dim)] md:text-base">
            Four models, matched to how your team works. Scope, timeline and
            commercials are agreed in writing before anything starts.
          </p>
        </Fade>

        <div className="mt-14 border-b border-[var(--border)]">
          {engagementModels.map((m, i) => (
            <Fade key={m.n} delay={i * 0.06}>
              <div className="ed-row flex flex-col gap-3 py-7 md:flex-row md:items-baseline md:gap-10 md:py-9">
                <span className="index-num w-12 shrink-0 text-2xl text-[var(--paper-faint)] md:text-3xl">
                  {m.n}
                </span>
                <div className="md:w-64 md:shrink-0">
                  <h3 className="text-xl font-extrabold !leading-[1.25] tracking-[-0.01em] text-[var(--ink)] md:text-2xl">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-[12px] font-semibold text-[var(--paper-faint)]">
                    {m.best}
                  </p>
                </div>
                <div className="max-w-xl">
                  <p className="text-sm font-normal !leading-relaxed text-[var(--paper-dim)] md:text-[15px]">
                    {m.desc}
                  </p>
                  <p className="mt-3 border-l-2 border-[var(--brand)] pl-4 text-[13px] font-medium !leading-relaxed text-[var(--ink)]">
                    {m.econ}
                  </p>
                </div>
              </div>
            </Fade>
          ))}
        </div>

        <Fade delay={0.15} className="mt-10">
          <Link to="/contact" className="u-link text-sm font-semibold text-[var(--on-dark)]">
            Not sure which fits? Describe the problem — we'll recommend one →
          </Link>
        </Fade>
      </div>
    </section>
  )
}
