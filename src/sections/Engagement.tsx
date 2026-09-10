import { Link } from 'react-router'
import { Fade } from '@/components/anim'

export const engagementModels = [
  {
    n: '01',
    title: 'Audit',
    desc: 'A senior review of your product, website or design system — what’s working, what’s costing you users, and a prioritized plan for what to fix first.',
    best: 'Best for: teams who know something is wrong but need a senior read on what and why.',
    econ: 'Fixed fee, fixed timeline — you get findings and a plan you can act on with or without us.',
  },
  {
    n: '02',
    title: 'Sprint',
    desc: 'One focused product problem, solved end-to-end — a confusing flow, an onboarding that loses users, a feature nobody finds. Scoped tightly, designed, prototyped and validated.',
    best: 'Best for: a specific, urgent problem with a measurable shape.',
    econ: 'Fixed scope, fixed quote — the price is agreed before work begins, and it doesn’t drift.',
  },
  {
    n: '03',
    title: 'Project',
    desc: 'A product, feature or experience designed end-to-end — research, UX, UI, design system, and frontend implementation where the engagement includes it. One accountable hand from brief to shipped.',
    best: 'Best for: a defined build or redesign with a clear finish line.',
    econ: 'Fixed scope, fixed quote — no design-to-development handoff tax, no two vendors blaming each other.',
  },
  {
    n: '04',
    title: 'Partnership',
    desc: 'Ongoing senior product-design support — a continuous design function rather than a series of briefs. Product, web and brand handled as one relationship.',
    best: 'Best for: companies that need a senior design function without building one.',
    econ: 'A flat monthly retainer — senior design capacity without a senior hire’s salary, notice period or overhead.',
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
            Four ways to engage, matched to where your product is. Scope,
            timeline and commercials are agreed in writing before anything starts.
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
