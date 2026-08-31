import { MaskText, Fade } from '@/components/anim'

const services = [
  {
    n: '001',
    name: 'UX Audit & Research',
    desc: 'Heuristic evaluation, usability testing, journey mapping — finding where your product quietly loses people.',
    tags: 'Audits / Testing / Insights',
  },
  {
    n: '002',
    name: 'Product UX Design',
    desc: 'End-to-end flows from first wireframe to high-fidelity UI. Screens that engineers can build and users instantly get.',
    tags: 'Flows / Wireframes / UI',
  },
  {
    n: '003',
    name: 'Design Systems',
    desc: 'Tokens, components and documentation that keep growing teams shipping consistently at speed.',
    tags: 'Tokens / Components / Docs',
  },
  {
    n: '004',
    name: 'Interaction & Prototyping',
    desc: 'Motion, micro-interactions and realistic prototypes that de-risk decisions before a line of code ships.',
    tags: 'Motion / Prototypes',
  },
  {
    n: '005',
    name: 'UX Strategy',
    desc: 'Product framing, roadmaps and success metrics — senior UX thinking embedded with your team.',
    tags: 'Vision / Roadmap / Metrics',
  },
]

export default function Services() {
  return (
    <section id="services" className="px-5 py-24 md:px-10 md:py-36">
      <div className="mb-14 flex items-end justify-between">
        <MaskText
          className="font-display text-[11vw] md:text-[6.5vw]"
          lines={[
            <span key="s">
              What we <span className="text-[var(--signal)]">do</span>
            </span>,
          ]}
        />
        <p className="mb-2 hidden font-mono2 text-[11px] text-[var(--paper-dim)] md:block">
          Services — UX focused
        </p>
      </div>

      <div>
        {services.map((s, i) => (
          <Fade key={s.n} delay={i * 0.05}>
            <div
              data-cursor="More"
              className="group grid grid-cols-12 items-baseline gap-3 border-t border-[var(--line)] py-7 transition-colors duration-300 hover:bg-[var(--ink-soft)] md:py-9"
            >
              <span className="col-span-2 font-mono2 text-[11px] text-[var(--signal)] md:col-span-1">
                /{s.n}
              </span>
              <h3 className="col-span-10 font-display text-3xl uppercase leading-none transition-transform duration-300 group-hover:translate-x-2 md:col-span-4 md:text-5xl">
                {s.name}
              </h3>
              <p className="col-span-10 col-start-3 mt-2 max-w-md text-sm font-light leading-relaxed text-[var(--paper-dim)] md:col-span-5 md:col-start-6 md:mt-0 md:text-base">
                {s.desc}
              </p>
              <span className="col-span-10 col-start-3 mt-2 font-mono2 text-[10px] text-[var(--paper-dim)] md:col-span-2 md:col-start-11 md:mt-0 md:text-right">
                {s.tags}
              </span>
            </div>
          </Fade>
        ))}
        <div className="border-t border-[var(--line)]" />
      </div>

      <Fade delay={0.1}>
        <p className="mt-10 font-mono2 text-[10px] leading-relaxed text-[var(--paper-dim)] md:text-xs">
          + Websites, brand & more — new services unlocking soon. Right now, the studio is UX-only by choice.
        </p>
      </Fade>
    </section>
  )
}
