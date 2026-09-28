import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const services = [
  {
    title: 'UX Design & Audit',
    body: 'Find what’s confusing. Fix what matters.',
    to: '/services/ux-design-audit',
  },
  {
    title: 'Product Design',
    body: 'Make a complicated product easier to use.',
    to: '/services/product-design',
  },
  {
    title: 'AI / ML Experience',
    body: 'AI that people can actually understand and use.',
    to: '/services/ai-ml-experience',
  },
  {
    title: 'SaaS Branding',
    body: 'Build a SaaS brand that works beyond the logo.',
    to: '/services/saas-branding',
  },
  {
    title: 'Design Systems',
    body: 'Stop solving the same interface problem again and again.',
    to: '/services/design-systems',
  },
  {
    title: 'Figma Design & Prototyping',
    body: 'Make the idea real before you build it.',
    to: '/services/figma-design-prototyping',
  },
]

/** SERVICES. How the studio can help — professional offerings, not a pricing template. */
export default function Services() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="services-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label">Services</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="services-heading" className="t-sec mt-8 max-w-xl text-[var(--ink)]">
            How I can help
          </h2>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Six services, one starting point: the problem your product has right now.
          </p>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 60} className="bg-[var(--bg)] p-8 md:p-10">
              <h3 className="t-sub text-[var(--ink)]">{s.title}</h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)]">{s.body}</p>
              <Link to={s.to} className="u-link mt-6 inline-block text-sm font-bold text-[var(--brand)]">
                Learn more →
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal delay={160}>
          <p className="mt-8 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Need ongoing senior design support instead of a one-off project?{' '}
            <Link to="/contact" className="u-link font-bold text-[var(--brand)]">
              Ask about a design partnership →
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
