import { Fade } from '@/components/anim'

export const processSteps = [
  { n: '01', name: 'Discover', desc: 'Understand the business, the users and the constraints before a single pixel moves.' },
  { n: '02', name: 'Define', desc: 'Pin down the problem, the priorities and what success actually looks like.' },
  { n: '03', name: 'Structure', desc: 'Build the information architecture and user flows everything else hangs on.' },
  { n: '04', name: 'Design', desc: 'UX, UI and interaction — designed in tight feedback loops with you, not in a vacuum.' },
  { n: '05', name: 'Prototype', desc: 'The risky ideas get tested with realistic prototypes before anyone commits to build.' },
  { n: '06', name: 'Build', desc: 'Implementation where it helps — design and front-end from the same hand, with nothing lost in translation.' },
  { n: '07', name: 'Refine', desc: 'Iterate, polish, ship — then iterate again on what real usage teaches.' },
]

export default function Process({ full = false }: { full?: boolean }) {
  return (
    <section className="bg-[var(--lav)] px-5 py-24 text-[var(--ink)] md:px-10 md:py-32" aria-labelledby="process-heading">
      <div className="mx-auto max-w-6xl">
        <Fade className={full ? '' : 'text-center'}>
          <p className="eyebrow text-[var(--lav-dim)]">Process</p>
          <h2 id="process-heading" className="mt-5 text-4xl font-bold !leading-[1.08] tracking-[-0.015em] md:text-6xl">
            A simple process. <span className="accent-text-light">Taken seriously.</span>
          </h2>
          <p className={`mt-5 max-w-xl text-sm font-normal !leading-relaxed text-[var(--lav-dim)] md:text-base ${full ? '' : 'mx-auto'}`}>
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
                <h3 className="text-xl font-bold !leading-[1.3]">{s.name}</h3>
                <p className="mt-2 text-sm font-normal !leading-relaxed text-[var(--lav-dim)]">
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
