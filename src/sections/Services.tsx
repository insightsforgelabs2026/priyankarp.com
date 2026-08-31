import { Link } from 'react-router'
import { Fade } from '@/components/anim'

/**
 * Service architecture (V2):
 * PRIMARY — the two things clients hire the studio for.
 * CAPABILITIES — the disciplines applied across both.
 */
export const primaryServices = [
  {
    n: '01',
    title: 'Websites',
    sub: 'New websites and redesigns that convert',
    desc: 'Strategy, UX, UI and responsive design carried through to implementation. Marketing sites and product sites that load fast, read clearly and turn visitors into enquiries.',
    tags: ['Strategy', 'Responsive UI', 'Implementation'],
  },
  {
    n: '02',
    title: 'Digital Products',
    sub: 'SaaS, AI and enterprise products',
    desc: 'End-to-end product experience for data-dense, role-heavy software — dashboards, AI tools and B2B platforms designed so users trust what the system tells them.',
    tags: ['SaaS', 'AI products', 'Enterprise'],
  },
]

export const capabilities = [
  {
    title: 'UX',
    desc: 'Research, journey mapping, information architecture and usability testing. Complex, multi-step workflows restructured until the right action is the obvious one.',
  },
  {
    title: 'UI',
    desc: 'Interface design with hierarchy, restraint and purpose — every screen readable, every state considered, nothing decorative without a job.',
  },
  {
    title: 'Design Systems',
    desc: 'Components, patterns and documentation that keep growing teams shipping consistently — and cut design-to-development time on every release after.',
  },
  {
    title: 'Design Engineering',
    desc: 'High-fidelity prototyping and front-end implementation. The same person who designs the interaction can build it — no translation layer, no fidelity lost in handoff.',
  },
]

export default function Services({ preview = false }: { preview?: boolean }) {
  const primary = primaryServices
  const caps = preview ? capabilities.slice(0, 4) : capabilities

  return (
    <section
      className="bg-[var(--navy)] px-5 py-24 md:px-10 md:py-32"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-6xl">
        <Fade className={preview ? '' : 'text-center'}>
          <p className="eyebrow text-[var(--paper-faint)]">Services</p>
          <h2
            id="services-heading"
            className="mt-5 text-4xl font-bold tracking-[-0.015em] text-[var(--ink)] md:text-6xl"
          >
            {preview ? (
              <>What you can hire me for.</>
            ) : (
              <>
                Two offerings. <span className="accent-text">Four capabilities.</span>
              </>
            )}
          </h2>
          <p
            className={`mt-5 max-w-xl text-sm font-normal leading-relaxed text-[var(--paper-dim)] md:text-base ${
              preview ? '' : 'mx-auto'
            }`}
          >
            Focused on client outcomes — not tool lists. Every engagement is
            led personally, from first workshop to shipped product.
          </p>
        </Fade>

        {/* PRIMARY */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {primary.map((s, i) => (
            <Fade key={s.n} delay={i * 0.08}>
              <div className="glass-card flex h-full flex-col rounded-2xl p-7 transition-colors duration-300 hover:border-[var(--border-strong)] md:p-9">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-3xl font-bold tracking-[-0.01em] text-[var(--ink)] md:text-4xl">
                    {s.title}
                  </h3>
                  <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--paper-faint)]">
                    Primary
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-[var(--paper-dim)]">{s.sub}</p>
                <p className="mt-4 text-sm font-normal leading-relaxed text-[var(--paper-dim)] md:text-[15px]">
                  {s.desc}
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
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
            </Fade>
          ))}
        </div>

        {/* CAPABILITIES */}
        <Fade delay={0.12} className="mt-16">
          <p className="eyebrow text-[var(--paper-faint)]">Capabilities — applied across both</p>
        </Fade>
        <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
          {caps.map((c, i) => (
            <Fade key={c.title} delay={i * 0.05} className="bg-[var(--navy)]">
              <div className="flex h-full flex-col gap-3 p-7">
                <h3 className="text-xl font-bold text-[var(--ink)]">{c.title}</h3>
                <p className="text-sm font-normal leading-relaxed text-[var(--paper-dim)]">
                  {c.desc}
                </p>
              </div>
            </Fade>
          ))}
        </div>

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
