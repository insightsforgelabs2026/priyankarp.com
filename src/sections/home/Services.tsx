import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const services = [
  {
    title: '2-Week UX Diagnostic',
    tagline: 'Two weeks. One clear picture of what to fix first.',
    meta: 'Fixed scope, 2 weeks, written findings',
  },
  {
    title: 'Product Design',
    tagline: 'Clear experiences for complicated product problems.',
  },
  {
    title: 'UX Design & Audit',
    tagline: 'Find what’s confusing. Fix what matters.',
  },
  {
    title: 'Websites & Brand Design',
    tagline: 'Websites designed and built to communicate clearly.',
  },
]

/** SERVICES SUMMARY — the four services at a glance, diagnostic first.
 *  One CTA for the whole section, to the Services page. */
export default function Services() {
  return (
    <section className="border-t border-[var(--on-dark-line)] bg-[var(--bg-dark)] px-5 py-16 text-[var(--on-dark)] md:px-10 md:py-24" aria-labelledby="services-heading">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <p className="s-label s-label-on-dark">Services</p>
          <h2 id="services-heading" className="t-sec mt-6 max-w-2xl">
            Four services. One senior designer, start to finish.
          </h2>
        </Reveal>
        <ol className="mt-14 border-t border-[var(--on-dark-line)]">
          {services.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 50} className="border-b border-[var(--on-dark-line)]">
              <div className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:items-baseline md:gap-8 md:py-9">
                <div className="md:col-span-4">
                  <h3 className="t-sub">{s.title}</h3>
                  {'meta' in s && s.meta && (
                    <p className="t-meta mt-3 text-[var(--brand-on-dark)]">{s.meta}</p>
                  )}
                </div>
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
