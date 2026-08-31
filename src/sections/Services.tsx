import { useState } from 'react'
import { Link } from 'react-router'
import { Fade } from '@/components/anim'

export const services = [
  {
    n: '01',
    title: 'Website Design',
    sub: 'New websites and redesigns that convert',
    desc: 'Strategy, UX, UI and responsive design carried through to implementation. Marketing sites and product sites that load fast, read clearly and turn visitors into enquiries.',
    tags: ['Strategy', 'Responsive UI', 'Implementation'],
  },
  {
    n: '02',
    title: 'UX Design',
    sub: 'Research, flows and information architecture',
    desc: 'User research, journey mapping, IA and usability testing. Complex, multi-step workflows restructured until the right action is the obvious one.',
    tags: ['Research', 'User flows', 'Usability'],
  },
  {
    n: '03',
    title: 'Product Design',
    sub: 'SaaS, AI and enterprise products',
    desc: 'End-to-end product experience for data-dense, role-heavy software — dashboards, AI tools and B2B platforms designed so users trust what the system tells them.',
    tags: ['SaaS', 'AI products', 'Enterprise'],
  },
  {
    n: '04',
    title: 'Design Systems',
    sub: 'Consistency that scales',
    desc: 'Components, patterns and documentation that keep growing teams shipping consistently — and cut design-to-development time on every release after.',
    tags: ['Components', 'Patterns', 'Documentation'],
  },
  {
    n: '05',
    title: 'Design Engineering',
    sub: 'From design to working front-end',
    desc: 'High-fidelity prototyping and front-end implementation. The same person who designs the interaction can build it — no translation layer, no fidelity lost in handoff.',
    tags: ['Prototyping', 'Front-end', 'Handoff-free'],
  },
]

export default function Services({ preview = false }: { preview?: boolean }) {
  const [open, setOpen] = useState(0)
  const list = preview ? services.slice(0, 3) : services

  return (
    <section className="bg-[var(--navy)] px-5 py-24 md:px-10 md:py-32" aria-labelledby="services-heading">
      <div className="mx-auto max-w-6xl">
        <Fade className={preview ? '' : 'text-center'}>
          <p className="eyebrow accent-text">Services</p>
          <h2 id="services-heading" className="mt-5 text-4xl font-bold tracking-[-0.015em] text-white md:text-6xl">
            {preview ? (
              <>What you can hire me for.</>
            ) : (
              <>
                Capabilities, delivered <span className="accent-text">end to end.</span>
              </>
            )}
          </h2>
          <p className={`mt-5 max-w-xl text-sm font-normal leading-relaxed text-[var(--paper-dim)] md:text-base ${preview ? '' : 'mx-auto'}`}>
            Focused on client outcomes — not tool lists. Every engagement is
            led personally, from first workshop to shipped product.
          </p>
        </Fade>

        <Fade delay={0.1} className="mt-14">
          <div role="list">
            {list.map((s, i) => {
              const isOpen = open === i
              return (
                <div key={s.n} role="listitem" className="border-t border-[var(--line)] last:border-b">
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-7 text-left md:py-8"
                  >
                    <div className="flex items-baseline gap-5 md:gap-9">
                      <span className="accent-text text-sm font-bold">{s.n}</span>
                      <div>
                        <h3 className={`text-2xl font-bold tracking-[-0.01em] transition-colors md:text-4xl ${isOpen ? 'accent-text' : 'text-white'}`}>
                          {s.title}
                        </h3>
                        <p className="mt-1 text-[13px] font-medium text-[var(--paper-dim)] md:text-sm">
                          {s.sub}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-xl font-normal transition-all duration-300 ${
                        isOpen
                          ? 'rotate-45 border-[var(--blue-soft)] text-[var(--blue-soft)]'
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
                      <div className="grid grid-cols-1 gap-6 pb-8 pl-9 md:grid-cols-2 md:pl-20">
                        <p className="max-w-md text-sm font-normal leading-relaxed text-[var(--paper-dim)] md:text-base">
                          {s.desc}
                        </p>
                        <div className="flex flex-wrap content-start gap-2">
                          {s.tags.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-[var(--line)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--paper-dim)]"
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
          <Fade delay={0.15} className="mt-12">
            <Link to="/services" className="btn-ghost">
              Explore all services <span aria-hidden>→</span>
            </Link>
          </Fade>
        )}
      </div>
    </section>
  )
}
