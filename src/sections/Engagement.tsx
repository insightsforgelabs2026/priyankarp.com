import { Link } from 'react-router'
import { Fade } from '@/components/anim'

export const engagementModels = [
  {
    n: '01',
    title: 'Project',
    desc: 'A defined scope with a clear start, finish and deliverables — a new brand, a website, a product redesign. Outcomes and timeline agreed in writing before work begins.',
    best: 'Best for: defined projects with a clear finish line.',
  },
  {
    n: '02',
    title: 'Partnership',
    desc: 'Ongoing senior design support — brand, product and digital handled as one continuous relationship rather than a series of briefs.',
    best: 'Best for: companies that need a senior design function without building one.',
  },
  {
    n: '03',
    title: 'Embedded',
    desc: 'Working inside your existing team — alongside your engineers, product managers and stakeholders, at your cadence, in your tools.',
    best: 'Best for: product teams that need senior design capacity in the room.',
  },
  {
    n: '04',
    title: 'Design + Build',
    desc: 'Design carried through to frontend implementation — the same hand designs it and builds it, so the shipped result matches the design exactly.',
    best: 'Best for: clients who need design and frontend implementation from one accountable source.',
  },
]

export default function Engagement() {
  return (
    <section
      className="bg-[var(--navy)] px-5 py-24 md:px-12 md:py-32"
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
                <p className="max-w-xl text-sm font-normal !leading-relaxed text-[var(--paper-dim)] md:text-[15px]">
                  {m.desc}
                </p>
              </div>
            </Fade>
          ))}
        </div>

        <Fade delay={0.15} className="mt-10">
          <Link to="/contact" className="btn-pill">
            Start a Project <span aria-hidden>→</span>
          </Link>
        </Fade>
      </div>
    </section>
  )
}
