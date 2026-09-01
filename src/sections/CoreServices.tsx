import { useState } from 'react'
import { Link } from 'react-router'
import { Fade } from '@/components/anim'
import GradientPlanes from '@/sections/GradientPlanes'

/**
 * Service architecture (UX-led):
 * UX Design is the core discipline — every other service is delivered
 * through it. Accordion interaction, one row open at a time.
 */
export const coreServices = [
  {
    title: 'UX Design',
    sub: 'The core of every engagement',
    desc: 'User research, journey mapping, information architecture, workflow analysis and usability testing. Complex, multi-step products restructured until the right action is the obvious one — for every role that touches the system.',
    points: ['User research & interviews', 'Information architecture', 'Workflow & journey design', 'Usability testing'],
  },
  {
    title: 'UI Design',
    sub: 'Interfaces with hierarchy and restraint',
    desc: 'Visual design where every screen is readable, every state is considered and nothing decorative exists without a job. Typography, spacing and colour applied with discipline, product-wide.',
    points: ['Visual & interaction design', 'Responsive layouts', 'State & edge-case design', 'Accessibility (WCAG)'],
  },
  {
    title: 'Websites',
    sub: 'New websites and redesigns that convert',
    desc: 'Strategy, UX, UI and responsive design carried through to implementation. Sites that load fast, read clearly and turn visitors into enquiries.',
    points: ['Site strategy & structure', 'Conversion-focused UX', 'Responsive UI', 'Implementation'],
  },
  {
    title: 'Digital Products',
    sub: 'SaaS, AI and enterprise products',
    desc: 'End-to-end experience for data-dense, role-heavy software — dashboards, AI tools and B2B platforms designed so users trust what the system tells them.',
    points: ['Product UX & flows', 'Dashboards & data UI', 'Onboarding design', 'Role-based experiences'],
  },
  {
    title: 'Design Systems',
    sub: 'Consistency that scales with the team',
    desc: 'Components, patterns, tokens and documentation that keep growing teams shipping consistently — and shorten design-to-development on every release after.',
    points: ['Component libraries', 'Design tokens', 'Documentation', 'Adoption support'],
  },
  {
    title: 'Design Engineering',
    sub: 'Designed and built by the same hand',
    desc: 'High-fidelity prototyping and front-end implementation in React and modern CSS. The person who designs the interaction builds it — no translation layer, no fidelity lost in handoff.',
    points: ['High-fidelity prototypes', 'Front-end implementation', 'Motion & interaction', 'Production-ready UI'],
  },
]

export default function CoreServices({ preview = false }: { preview?: boolean }) {
  const [open, setOpen] = useState(0)

  return (
    <section
      className="relative overflow-hidden bg-[var(--navy)] px-5 py-24 md:px-10 md:py-32"
      aria-labelledby="services-heading"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -scale-x-100">
        <GradientPlanes accent={false} intensity={0.6} className="h-full w-full opacity-40" />
      </div>
      <div className="relative mx-auto max-w-6xl">
        <Fade className={preview ? '' : 'text-center'}>
          <p className="eyebrow text-[var(--paper-faint)]">Core services</p>
          <h2
            id="services-heading"
            className="mt-5 text-4xl font-bold !leading-[1.08] tracking-[-0.015em] text-[var(--ink)] md:text-6xl"
          >
            UX at the core.{' '}
            <span className="accent-text">Everything a product needs around it.</span>
          </h2>
          <p
            className={`mt-5 max-w-xl text-sm font-normal !leading-relaxed text-[var(--paper-dim)] md:text-base ${
              preview ? '' : 'mx-auto'
            }`}
          >
            Every engagement starts with user experience — research,
            structure, flows — then carries through UI, systems and
            implementation. One senior designer, accountable end to end.
          </p>
        </Fade>

        <Fade delay={0.1} className="mt-14">
          <div className="overflow-hidden rounded-2xl border border-[var(--line)]">
            {coreServices.map((s, i) => {
              const isOpen = open === i
              return (
                <div key={s.title} className={i > 0 ? 'border-t border-[var(--line)]' : ''}>
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`service-panel-${i}`}
                    className={`flex w-full items-center justify-between gap-6 px-6 py-6 text-left transition-colors md:px-9 md:py-7 ${
                      isOpen ? 'bg-[var(--bg-secondary)]' : 'bg-white hover:bg-[var(--bg-secondary)]'
                    }`}
                  >
                    <span className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-5">
                      <span className={`text-2xl font-bold tracking-[-0.01em] md:text-3xl ${isOpen ? 'text-[var(--blue)]' : 'text-[var(--ink)]'}`}>
                        {s.title}
                      </span>
                      <span className="text-sm font-medium text-[var(--paper-faint)]">{s.sub}</span>
                    </span>
                    <span
                      aria-hidden
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-lg font-medium transition-all ${
                        isOpen
                          ? 'border-[var(--blue)] bg-[var(--blue)] text-white'
                          : 'border-[var(--border-strong)] text-[var(--ink)]'
                      }`}
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div
                      id={`service-panel-${i}`}
                      className="border-t border-[var(--line)] bg-[var(--bg-secondary)] px-6 py-7 md:px-9 md:py-9"
                    >
                      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                        <p className="max-w-xl text-[15px] font-normal !leading-relaxed text-[var(--paper-dim)]">
                          {s.desc}
                        </p>
                        <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {s.points.map((pt) => (
                            <li
                              key={pt}
                              className="flex items-center gap-2.5 rounded-full border border-[var(--line)] bg-white px-4 py-2.5 text-[13px] font-semibold text-[var(--ink)]"
                            >
                              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[var(--blue)]" />
                              {pt}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </Fade>

        {preview && (
          <Fade delay={0.15} className="mt-12">
            <Link to="/services" className="btn-ghost">
              Explore services <span aria-hidden>→</span>
            </Link>
          </Fade>
        )}
      </div>
    </section>
  )
}
