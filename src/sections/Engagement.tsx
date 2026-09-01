import { Link } from 'react-router'
import { Fade } from '@/components/anim'

export const engagementModels = [
  {
    n: '01',
    title: 'Project-based',
    desc: 'A defined scope with a clear start, finish and deliverables — a new website, a redesign, a critical product flow. Outcomes agreed before work begins.',
    best: 'Best for: new websites, redesigns, defined product work.',
  },
  {
    n: '02',
    title: 'Design sprint',
    desc: 'A short, intensive burst to crack one hard problem — an audit, a failing flow, a prototype to put in front of users or investors.',
    best: 'Best for: audits, validation, unblocking a stuck decision.',
  },
  {
    n: '03',
    title: 'Embedded designer',
    desc: 'Ongoing senior design capacity inside your team — UX, UI and front-end covered, without the cost and risk of a full-time hire.',
    best: 'Best for: growing product teams without an in-house designer.',
  },
  {
    n: '04',
    title: 'Advisory',
    desc: 'Senior design judgment on call — reviews of your product, your designs or your design hires. Honest, specific, actionable.',
    best: 'Best for: teams with designers who want a senior second pair of eyes.',
  },
]

export default function Engagement() {
  return (
    <section
      className="bg-[var(--navy)] px-5 py-24 md:px-10 md:py-32"
      aria-labelledby="engagement-heading"
    >
      <div className="mx-auto max-w-6xl">
        <Fade>
          <p className="eyebrow text-[var(--paper-faint)]">Engagement models</p>
          <h2
            id="engagement-heading"
            className="mt-5 max-w-3xl text-4xl font-bold !leading-[1.12] tracking-[-0.015em] text-[var(--ink)] md:text-6xl"
          >
            Ways to work together.
          </h2>
          <p className="mt-5 max-w-xl text-sm font-normal !leading-relaxed text-[var(--paper-dim)] md:text-base">
            Every engagement is scoped around your project. Timeline,
            deliverables and commercials are agreed in writing before work begins.
          </p>
        </Fade>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2">
          {engagementModels.map((m, i) => (
            <Fade key={m.n} delay={i * 0.06}>
              <div className="flex h-full flex-col bg-[var(--navy)] p-7 md:p-9">
                <span className="text-[var(--paper-faint)] text-sm font-extrabold">{m.n}</span>
                <h3 className="mt-4 text-2xl font-bold !leading-[1.25] tracking-[-0.01em] text-[var(--ink)]">
                  {m.title}
                </h3>
                <p className="mt-3 text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
                  {m.desc}
                </p>
                <p className="mt-auto pt-5 text-[12px] font-semibold text-[var(--paper-faint)]">
                  {m.best}
                </p>
              </div>
            </Fade>
          ))}
        </div>

        <Fade delay={0.15} className="mt-10">
          <Link to="/contact" className="btn-pill">
            Discuss your project <span aria-hidden>→</span>
          </Link>
        </Fade>
      </div>
    </section>
  )
}
