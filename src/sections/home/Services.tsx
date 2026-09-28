import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const services = [
  {
    title: 'Product Experience Audit',
    body: 'Find what’s making your product harder to use.',
    to: '/services/ux-design-audit',
  },
  {
    title: 'Product Design',
    body: 'Turn complex requirements into clear, usable product experiences.',
    to: '/services/product-design',
  },
  {
    title: 'AI Product Design',
    body: 'Design AI experiences that are useful, understandable and trustworthy.',
    to: '/services/ai-ml-experience',
  },
  {
    title: 'Design Partnership',
    body: 'Senior product-design support without adding another full-time layer.',
    to: '/services',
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
      </div>
    </section>
  )
}
