import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const primary = [
  {
    title: 'Product Design',
    body: 'Structure user journeys, simplify workflows and design interfaces that support real product tasks.',
    to: '/services/product-design',
  },
  {
    title: 'AI Product UX',
    body: 'Design understandable AI experiences with clear feedback, useful controls and appropriate user oversight.',
    to: '/services/ai-ml-experience',
  },
  {
    title: 'UX Audit',
    body: 'Identify usability problems, assess key journeys and prioritise the changes that matter most.',
    to: '/services/ux-design-audit',
  },
]

const supporting = [
  { title: 'Design Systems', to: '/services/design-systems' },
  { title: 'Branding & Visual Identity', to: '/services/saas-branding' },
  { title: 'Website Design & Development', to: '/services/figma-design-prototyping' },
]

/** SERVICES. How the studio can help — professional offerings, not a pricing template. */
export default function Services() {
  return (
    <section className="px-5 py-20 md:px-10 md:py-32" aria-labelledby="services-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label">Services</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="services-heading" className="t-sec mt-8 max-w-xl text-[var(--ink)]">
            Design support for products at every stage.
          </h2>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
            From defining the experience to delivering the interface, the work stays connected to the problem your
            business needs to solve.
          </p>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-3">
          {primary.map((s, i) => (
            <Reveal key={s.title} delay={i * 60} className="bg-[var(--bg)] p-8 md:p-10">
              <h3 className="t-sub text-[var(--ink)]">{s.title}</h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)]">{s.body}</p>
              <Link to={s.to} className="u-link mt-6 inline-block text-sm font-semibold text-[var(--brand)]">
                Learn more →
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal delay={180}>
          <p className="mt-10 text-[15px] leading-relaxed text-[var(--text-secondary)]">
            <span className="t-meta mr-4 text-[var(--text-muted)]">Supporting capabilities</span>
            {supporting.map((s, i) => (
              <span key={s.title}>
                {i > 0 && <span className="mx-2 text-[var(--text-muted)]">·</span>}
                <Link to={s.to} className="u-link font-semibold text-[var(--ink)]">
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
