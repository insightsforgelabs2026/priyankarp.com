import { MaskText, Fade } from '@/components/anim'

const steps = [
  {
    n: '01',
    name: 'Discover',
    desc: 'Research, audits and stakeholder interviews. We learn your business before touching a pixel.',
  },
  {
    n: '02',
    name: 'Define',
    desc: 'Journeys, information architecture and sharp problem framing. We agree on what "good" means.',
  },
  {
    n: '03',
    name: 'Design',
    desc: 'Flows, wireframes, high-fidelity UI and prototypes — tested with real users, not opinions.',
  },
  {
    n: '04',
    name: 'Deliver',
    desc: 'Developer-ready specs, systems and QA support. The studio stays until it ships right.',
  },
]

export default function Process() {
  return (
    <section className="px-5 py-24 md:px-10 md:py-36">
      <div className="mb-14 flex items-end justify-between">
        <MaskText
          className="font-display text-[11vw] md:text-[6.5vw]"
          lines={[
            <span key="p">
              How we <span className="text-outline">work</span>
            </span>,
          ]}
        />
        <p className="mb-2 hidden font-mono2 text-[11px] text-[var(--paper-dim)] md:block">
          Process — 20 years, distilled
        </p>
      </div>

      <div className="grid grid-cols-1 gap-px bg-[var(--line)] md:grid-cols-4">
        {steps.map((s, i) => (
          <Fade key={s.n} delay={i * 0.08} className="bg-[var(--ink)]">
            <div className="flex h-full flex-col justify-between gap-10 p-6 md:p-8">
              <span className="font-display text-6xl text-outline md:text-7xl">{s.n}</span>
              <div>
                <h3 className="font-display text-2xl uppercase md:text-3xl">{s.name}</h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-[var(--paper-dim)]">
                  {s.desc}
                </p>
              </div>
            </div>
          </Fade>
        ))}
      </div>
    </section>
  )
}
