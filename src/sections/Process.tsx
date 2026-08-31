import { Fade } from '@/components/anim'

export const processSteps = [
  { n: '01', name: 'Discover', desc: 'Understand the business, users and constraints before any design begins.' },
  { n: '02', name: 'Define', desc: 'Clarify the problem, the priorities and what success looks like.' },
  { n: '03', name: 'Structure', desc: 'Create the information architecture and user flows everything hangs on.' },
  { n: '04', name: 'Design', desc: 'Create the UX, UI and interaction — in tight feedback loops with you.' },
  { n: '05', name: 'Prototype', desc: 'Test the important ideas with realistic prototypes before committing.' },
  { n: '06', name: 'Build', desc: 'Implement where appropriate — design and front-end from the same hand.' },
  { n: '07', name: 'Refine', desc: 'Iterate, polish and ship. Then iterate again on what you learn.' },
]

export default function Process({ full = false }: { full?: boolean }) {
  return (
    <section className="bg-[var(--lav)] px-5 py-24 text-[var(--ink)] md:px-10 md:py-32" aria-labelledby="process-heading">
      <div className="mx-auto max-w-6xl">
        <Fade className={full ? '' : 'text-center'}>
          <p className="eyebrow text-[var(--lav-dim)]">Process</p>
          <h2 id="process-heading" className="mt-5 text-4xl font-bold tracking-[-0.015em] md:text-6xl">
            A simple process. <span className="accent-text-light">Serious design thinking.</span>
          </h2>
          <p className={`mt-5 max-w-xl text-sm font-normal leading-relaxed text-[var(--lav-dim)] md:text-base ${full ? '' : 'mx-auto'}`}>
            The stages stay constant; the depth adapts to your project's scope,
            timeline and team.
          </p>
        </Fade>

        <ol className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--light-line)] bg-[var(--light-line)] sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((s, i) => (
            <Fade
              as="li"
              key={s.n}
              delay={i * 0.05}
              className="flex h-full flex-col gap-10 bg-[var(--lav)] p-7 transition-colors hover:bg-white"
            >
              <span className="text-[var(--lav-dim)] text-sm font-extrabold">{s.n}</span>
              <div>
                <h3 className="text-xl font-bold">{s.name}</h3>
                <p className="mt-2 text-sm font-normal leading-relaxed text-[var(--lav-dim)]">
                  {s.desc}
                </p>
              </div>
            </Fade>
          ))}
        </ol>
      </div>
    </section>
  )
}
