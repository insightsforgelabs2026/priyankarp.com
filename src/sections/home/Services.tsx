import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const services = [
  {
    title: 'Product Strategy',
    tagline: 'Decide what to build, in what order, and why.',
  },
  {
    title: 'SaaS & Enterprise UX',
    tagline: 'Clear experiences for complicated product problems.',
  },
  {
    title: 'AI Product Design',
    tagline: 'AI features people understand, trust and control.',
  },
  {
    title: 'Design Systems',
    tagline: 'Design once. Ship consistently everywhere.',
  },
  {
    title: 'UX Optimisation',
    tagline: 'Find what is costing you users. Fix what matters first.',
  },
]

/** SERVICES SUMMARY — the five services at a glance.
 *  One CTA for the whole section, to the Services page. */
export default function Services() {
  return (
    <section className="border-t border-[var(--on-dark-line)] bg-[var(--bg-dark)] px-5 py-16 text-[var(--on-dark)] md:px-10 md:py-24" aria-labelledby="services-heading">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <h2 id="services-heading" className="t-sec max-w-2xl">
            Five services. One senior designer, start to finish.
          </h2>
        </Reveal>
        <ol className="mt-14 border-t border-[var(--on-dark-line)]">
          {services.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 50} className="border-b border-[var(--on-dark-line)]">
              <div className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:items-baseline md:gap-8 md:py-9">
                <h3 className="t-sub md:col-span-4">{s.title}</h3>
                <p className="max-w-xl text-[15px] leading-relaxed text-[var(--on-dark-dim)] md:col-span-8">
                  {s.tagline}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={120}>
          <p className="mt-10">
            <Link to="/services" className="u-link text-sm font-semibold text-[var(--brand-on-dark)]">
              See services in detail
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
