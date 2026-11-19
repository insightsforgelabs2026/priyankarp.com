import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const services = [
  {
    title: 'Product Strategy',
    tagline: 'Decide what to build, in what order, and why.',
    slug: 'product-strategy',
  },
  {
    title: 'SaaS & Enterprise UX',
    tagline: 'Clear experiences for complicated product problems.',
    slug: 'saas-enterprise-ux',
  },
  {
    title: 'AI Product Design',
    tagline: 'AI features people understand, trust and control.',
    slug: 'ai-product-design',
  },
  {
    title: 'Design Systems',
    tagline: 'Design once. Ship consistently everywhere.',
    slug: 'design-systems',
  },
  {
    title: 'UX Optimisation',
    tagline: 'Find what is costing you users. Fix what matters first.',
    slug: 'ux-optimisation',
  },
]

/** SERVICES SUMMARY — editorial index rows on a pale-green band: large green
 *  numerals, display-type service names, hairline separators, hover shifts
 *  the name to primary green. One CTA for the whole section. */
export default function Services() {
  return (
    <section className="bg-[var(--pale)] px-5 py-16 md:px-10 md:py-24" aria-labelledby="services-heading">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <h2 id="services-heading" className="t-sec max-w-2xl text-[var(--ink)]">
            Five services. One senior designer, start to finish.
          </h2>
        </Reveal>
        <ol className="mt-14 border-t border-[var(--border-strong)]/40">
          {services.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 50} className="border-b border-[var(--border-strong)]/40">
              <Link
                to={`/services/${s.slug}`}
                className="group grid grid-cols-1 gap-2 py-7 md:grid-cols-12 md:items-baseline md:gap-8 md:py-9"
                aria-label={`${s.title}, services`}
              >
                <span aria-hidden className="font-[var(--font-display)] text-3xl font-bold leading-none tracking-[-0.02em] text-[var(--brand-text)] md:col-span-2 md:text-4xl">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="t-sub text-[var(--ink)] transition-colors duration-200 group-hover:text-[var(--brand-text)] md:col-span-5">
                  {s.title}
                </h3>
                <p className="max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)] md:col-span-5">
                  {s.tagline}
                </p>
              </Link>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={120}>
          <p className="mt-10">
            <Link to="/services" className="u-link text-sm font-semibold text-[var(--brand-text)]">
              See services in detail
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
