import { Fade } from '@/components/anim'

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

/** Section 02 — studio point of view (dark anchor near the top of the page). */
export default function Pov() {
  return (
    <section
      className="bg-[var(--bg-inverse)] px-5 py-24 text-[var(--on-dark)] md:px-10 md:py-32"
      aria-labelledby="pov-heading"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 lg:grid-cols-12">
        <Fade className="lg:col-span-5">
          <p className="sec-marker sec-marker-on-dark text-[var(--on-dark-faint)]">Our point of view</p>
          <h2
            id="pov-heading"
            className="mt-6 text-4xl font-extrabold !leading-[1.08] tracking-[-0.02em] md:text-5xl"
          >
            We don’t start with screens.{' '}
            <span className="accent-text-on-dark">We start with the problem.</span>
          </h2>
          <p className="mt-7 max-w-md text-base font-normal !leading-relaxed text-[var(--on-dark-dim)]">
            Most design work fails before it begins — a solution in search of
            a problem. Our work starts earlier and ends later: understand,
            define, then design.
          </p>
        </Fade>
        <div className="lg:col-span-7">
          <ol className="rule-list-dark border-b border-[var(--on-dark-line)]">
            {steps.map((s, i) => (
              <Fade as="li" key={s.n} delay={i * 0.05}>
                <div className="flex flex-col gap-1.5 py-5 md:flex-row md:items-baseline md:gap-10">
                  <span className="index-num shrink-0 text-xl text-[var(--on-dark-faint)] md:w-10 md:text-2xl">
                    {s.n}
                  </span>
                  <h3 className="shrink-0 text-base font-bold !leading-[1.3] text-[var(--on-dark)] md:w-52 md:text-lg">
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
