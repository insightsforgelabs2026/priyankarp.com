import { Fade } from '@/components/anim'
import Marquee from '@/sections/Marquee'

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

const tools = [
  'Figma',
  'FigJam',
  'Maze',
  'Framer',
  'Principle',
  'Notion',
  'Storybook',
  'Miro',
]

export default function Process() {
  return (
    <section className="bg-[var(--navy)] px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Fade className="text-center">
          <h2 className="text-4xl font-extralight tracking-[-0.01em] text-white md:text-6xl">
            How we <span className="grad-text font-light">work</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-sm font-light leading-relaxed text-[var(--paper-dim)] md:text-base">
            Twenty years of practice, distilled into four moves.
          </p>
        </Fade>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] md:grid-cols-4">
          {steps.map((s, i) => (
            <Fade key={s.n} delay={i * 0.08} className="bg-[var(--navy)]">
              <div className="flex h-full flex-col justify-between gap-12 p-7 md:p-8">
                <span className="grad-text font-mono2 text-sm">{s.n}</span>
                <div>
                  <h3 className="text-2xl font-light text-white">{s.name}</h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-[var(--paper-dim)]">
                    {s.desc}
                  </p>
                </div>
              </div>
            </Fade>
          ))}
        </div>

        <Fade delay={0.1} className="mt-20">
          <p className="text-center font-mono2 text-[10px] uppercase tracking-[0.14em] text-[var(--paper-dim)]">
            Modern UX tools used across the workflow
          </p>
        </Fade>
      </div>
      <Fade delay={0.15} className="mt-8">
        <Marquee
          items={tools}
          duration={26}
          className="border-y border-[var(--line)] py-5 font-mono2 text-sm uppercase tracking-[0.12em] text-[var(--paper-dim)]"
        />
      </Fade>
    </section>
  )
}
