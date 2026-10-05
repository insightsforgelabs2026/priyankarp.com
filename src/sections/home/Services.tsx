import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const primary = [
  {
    n: '01',
    title: 'Product Design',
    body: 'Structure user journeys, simplify workflows and design interfaces around real product tasks.',
    to: '/services/product-design',
  },
  {
    n: '02',
    title: 'AI Product UX',
    body: 'Design understandable AI experiences with clear feedback, useful controls and appropriate user oversight.',
    to: '/services/ai-ml-experience',
  },
  {
    n: '03',
    title: 'UX Audit',
    body: 'Identify usability problems, assess key journeys and prioritise practical improvements.',
    to: '/services/ux-design-audit',
  },
]

const supporting = [
  { title: 'Design Systems', to: '/services/design-systems' },
  { title: 'Branding', to: '/services/saas-branding' },
  { title: 'Website Design and Development', to: '/services/figma-design-prototyping' },
]

/** SERVICES. Large typographic rows on a navy field; supporting capabilities secondary. */
export default function Services() {
  return (
    <section className="bg-[var(--bg-dark)] px-5 py-20 text-[var(--on-dark)] md:px-10 md:py-32" aria-labelledby="services-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label s-label-on-dark">Services</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="services-heading" className="t-sec mt-8 max-w-2xl">
            From product thinking to finished interfaces.
          </h2>
        </Reveal>
        <ol className="mt-14 border-t border-[var(--on-dark-line)]">
          {primary.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 60} className="border-b border-[var(--on-dark-line)]">
              <Link
                to={s.to}
                className="group grid grid-cols-[auto_1fr] items-baseline gap-5 py-8 md:grid-cols-12 md:gap-8 md:py-10"
              >
                <span className="text-sm font-bold tracking-[0.08em] text-[var(--brand-on-dark)] md:col-span-1">
                  {s.n}
                </span>
                <h3 className="text-xl font-semibold tracking-[-0.015em] text-[var(--on-dark)] transition-colors group-hover:text-[var(--brand-on-dark)] md:col-span-5 md:text-2xl">
                  {s.title}
                </h3>
                <p className="col-start-2 max-w-md text-[15px] leading-relaxed text-[var(--on-dark-dim)] md:col-span-4 md:col-start-7">
                  {s.body}
                </p>
                <span
                  aria-hidden="true"
                  className="hidden text-right text-xl text-[var(--on-dark-dim)] transition-all group-hover:translate-x-1 group-hover:text-[var(--brand-on-dark)] md:col-span-2 md:block"
                >
                  →
                </span>
              </Link>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={180}>
          <p className="mt-10 text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
            <span className="t-meta mr-4 text-[var(--on-dark-dim)]">Supporting capabilities</span>
            {supporting.map((s, i) => (
              <span key={s.title}>
                {i > 0 && <span className="mx-2 text-[var(--on-dark-dim)]">·</span>}
                <Link to={s.to} className="u-link font-semibold text-[var(--on-dark)]">
                  {s.title}
                </Link>
              </span>
            ))}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
