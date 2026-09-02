import { Fade, WordReveal } from '@/components/anim'

const steps = [
  { n: '01', t: 'Understand the business', d: 'Goals, constraints and what success actually looks like.' },
  { n: '02', t: 'Understand users', d: 'Who they are, what they’re trying to do, what gets in their way.' },
  { n: '03', t: 'Find friction', d: 'Where the experience leaks time, trust and momentum.' },
  { n: '04', t: 'Define the right problem', d: 'The problem worth solving, stated plainly enough to build against.' },
  { n: '05', t: 'Explore solutions', d: 'Concepts and alternatives, tested against the problem — not taste.' },
  { n: '06', t: 'Design', d: 'UX, UI and systems, designed to be built.' },
  { n: '07', t: 'Validate', d: 'Assumptions tested with realistic prototypes before anyone commits.' },
  { n: '08', t: 'Refine', d: 'Iterate until the answer holds up. Then ship it.' },
]

/** Point of view — dark editorial anchor with oversized statement. */
export default function Pov() {
  return (
    <section
      className="bg-[var(--bg-inverse)] px-5 py-24 text-[var(--on-dark)] md:px-12 md:py-36"
      aria-labelledby="pov-heading"
    >
      <div className="mx-auto max-w-[1400px]">
        <Fade>
          <p className="rail-label rail-label-on-dark text-[var(--on-dark-faint)]">Point of view</p>
        </Fade>
        <WordReveal
          as="h2"
          text="Complex products don’t need complicated experiences."
          className="display-sec mt-8 max-w-5xl !normal-case text-[var(--on-dark)] md:mt-12"
          stagger={0.05}
        />
        <Fade className="mt-8 max-w-xl">
          <p className="text-base font-normal !leading-relaxed text-[var(--on-dark-dim)] md:text-lg">
            Clarity is not a style — it’s a structure. The work is to find the
            shortest path between a complex system and a person who just wants
            the answer. That means understanding before designing, and defining
            the problem before solving it.
          </p>
        </Fade>

        <div className="mt-16 md:mt-20">
          <ol className="border-b border-[var(--on-dark-line)]">
            {steps.map((s, i) => (
              <Fade as="li" key={s.n} delay={i * 0.04}>
                <div className="ed-row ed-row-dark flex flex-col gap-1.5 py-5 pl-5 md:flex-row md:items-baseline md:gap-12 md:py-6">
                  <span className="index-num shrink-0 text-lg text-[var(--on-dark-faint)] md:w-12 md:text-xl">
                    {s.n}
                  </span>
                  <h3 className="shrink-0 text-lg font-bold !leading-[1.25] text-[var(--on-dark)] md:w-64 md:text-xl">
                    {s.t}
                  </h3>
                  <p className="text-sm font-normal !leading-relaxed text-[var(--on-dark-dim)]">
                    {s.d}
                  </p>
                </div>
              </Fade>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
