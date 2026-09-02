import { Link } from 'react-router'
import { Fade, WordReveal } from '@/components/anim'
import { DesignToCode } from '@/components/banners'

const stages = [
  { n: '01', t: 'Understand', d: 'Business, users, technology and constraints.' },
  { n: '02', t: 'Define', d: 'Identify the actual problem.' },
  { n: '03', t: 'Explore', d: 'Develop possible directions.' },
  { n: '04', t: 'Design', d: 'Create the experience and visual system.' },
  { n: '05', t: 'Validate', d: 'Prototype, test and refine.' },
  { n: '06', t: 'Build', d: 'Design and frontend built together, to spec.' },
  { n: '07', t: 'Evolve', d: 'Support iteration and scale.' },
]

/** Approach — seven stages, cobalt-rail rows. */
export default function ApproachStrip() {
  return (
    <section
      className="bg-[var(--bg-secondary)] px-5 py-16 md:px-12 md:py-24"
      aria-labelledby="approach-heading"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div>
            <Fade>
              <p className="rail-label text-[var(--text-muted)]">Approach</p>
            </Fade>
            <WordReveal
              as="h2"
              text="From uncertainty to clarity."
              className="display-sec mt-8 max-w-3xl !normal-case text-[var(--ink)]"
              stagger={0.05}
            />
          </div>
          <Fade className="flex flex-col items-start gap-8">
            <DesignToCode />
            <Link to="/approach" className="btn-ghost shrink-0">
              See the approach <span aria-hidden>→</span>
            </Link>
          </Fade>
        </div>

        <ol className="mt-16 border-b border-[var(--border)] md:mt-20">
          {stages.map((s, i) => (
            <Fade as="li" key={s.n} delay={i * 0.04}>
              <div className="ed-row flex flex-col gap-2 py-5 pl-5 md:flex-row md:items-baseline md:gap-14 md:py-7">
                <span className="index-num w-14 shrink-0 text-2xl text-[var(--text-muted)] md:text-3xl">
                  {s.n}
                </span>
                <h3 className="w-52 shrink-0 text-2xl font-extrabold !leading-[1.1] tracking-[-0.02em] text-[var(--ink)] md:text-3xl">
                  {s.t}
                </h3>
                <p className="max-w-xl text-sm font-normal !leading-relaxed text-[var(--text-secondary)] md:text-[15.5px]">
                  {s.d}
                </p>
              </div>
            </Fade>
          ))}
        </ol>

        <Fade delay={0.1}>
          <p className="mt-10 max-w-3xl text-sm font-normal !leading-relaxed text-[var(--text-secondary)] md:text-base">
            <span aria-hidden className="mr-3 inline-block h-2.5 w-2.5 rounded-full bg-[var(--brand)]" />
            Projects don’t always follow exactly the same sequence. The loop —
            understand → explore → test → refine — repeats inside every stage
            until the answer holds up, and progress is visible weekly.
          </p>
        </Fade>
      </div>
    </section>
  )
}
