import { useState } from 'react'
import { Link } from 'react-router'
import { Fade } from '@/components/anim'

const services = [
  {
    n: '01',
    title: 'UX Audit & Research',
    sub: 'Finding where products quietly lose people',
    desc: 'Heuristic evaluation, usability testing, journey mapping and workflow analysis. The studio uncovers friction across multi-step flows so design decisions start from evidence, not opinion.',
    tags: ['Heuristic audits', 'Usability testing', 'Journey mapping'],
  },
  {
    n: '02',
    title: 'Product UX Design',
    sub: 'End-to-end experience design',
    desc: 'From first wireframe to high-fidelity UI — flows, screens and states that engineers can build and users instantly understand. Complex, data-dense interfaces made to feel obvious.',
    tags: ['User flows', 'Wireframes', 'High-fidelity UI'],
  },
  {
    n: '03',
    title: 'Design Systems',
    sub: 'Consistency that scales with your team',
    desc: 'Reusable components, tokens and documentation that keep growing product teams shipping consistently — and cut design-to-development time on every release after.',
    tags: ['UI components', 'Design tokens', 'Documentation'],
  },
  {
    n: '04',
    title: 'Interaction & Prototyping',
    sub: 'De-risk decisions before code ships',
    desc: 'Motion, micro-interactions and realistic prototypes that let stakeholders and users experience the product early — so the big calls get made before engineering invests.',
    tags: ['Motion design', 'Micro-interactions', 'Prototypes'],
  },
  {
    n: '05',
    title: 'UX Strategy',
    sub: 'Senior thinking, embedded with your team',
    desc: 'Product framing, roadmaps and success metrics. Twenty years of pattern recognition applied to your hardest product decisions — as an ongoing partner, not a one-off deck.',
    tags: ['Product vision', 'Roadmapping', 'UX metrics'],
  },
]

export default function Services({ preview = false }: { preview?: boolean }) {
  const [open, setOpen] = useState(0)
  const list = preview ? services.slice(0, 3) : services

  return (
    <section id="services" className="bg-[var(--navy)] px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Fade className="text-center">
          <h2 className="text-4xl font-extralight tracking-[-0.01em] text-white md:text-6xl">
            Core services at <span className="grad-text font-light">Priyankar P</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm font-light leading-relaxed text-[var(--paper-dim)] md:text-base">
            UX-only by choice — deep instead of wide. Websites, brand and more
            unlock as the studio grows.
          </p>
        </Fade>

        <Fade delay={0.1} className="mt-16">
          <div>
            {list.map((s, i) => {
              const isOpen = open === i
              return (
                <div key={s.n} className="border-t border-[var(--line)] last:border-b">
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    data-cursor={isOpen ? 'Close' : 'Open'}
                    className="flex w-full items-center justify-between gap-6 py-7 text-left md:py-9"
                  >
                    <div className="flex items-baseline gap-5 md:gap-10">
                      <span className="grad-text font-mono2 text-xs">{s.n}</span>
                      <div>
                        <h3
                          className={`text-2xl font-light tracking-[-0.01em] transition-colors md:text-4xl ${
                            isOpen ? 'grad-text' : 'text-white'
                          }`}
                        >
                          {s.title}
                        </h3>
                        <p className="mt-1 text-xs font-light text-[var(--paper-dim)] md:text-sm">
                          {s.sub}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-lg font-extralight transition-all duration-300 ${
                        isOpen
                          ? 'rotate-45 border-[var(--violet)] text-[var(--violet)]'
                          : 'border-[var(--line)] text-[var(--paper-dim)]'
                      }`}
                      aria-hidden
                    >
                      +
                    </span>
                  </button>
                  <div
                    className="grid transition-[grid-template-rows] duration-500 ease-out"
                    style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                  >
                    <div className="overflow-hidden">
                      <div className="grid grid-cols-1 gap-6 pb-9 pl-9 md:grid-cols-2 md:pl-24">
                        <p className="max-w-md text-sm font-light leading-relaxed text-[var(--paper-dim)] md:text-base">
                          {s.desc}
                        </p>
                        <div className="flex flex-wrap content-start gap-2">
                          {s.tags.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-[var(--line)] px-3.5 py-1.5 font-mono2 text-[10px] uppercase tracking-[0.1em] text-[var(--paper-dim)]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </Fade>

        {preview && (
          <Fade delay={0.15} className="mt-12 text-center">
            <Link
              to="/services"
              data-cursor="All"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-6 py-3 text-sm font-light text-[var(--paper)] transition-colors hover:border-[var(--violet)] hover:text-white"
            >
              Explore all services <span aria-hidden>→</span>
            </Link>
          </Fade>
        )}
      </div>
    </section>
  )
}
