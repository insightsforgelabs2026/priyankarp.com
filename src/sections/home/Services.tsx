import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const primary = [
  {
    title: 'Product Design',
    blurb:
      'Make complex products easier to understand and use. Improve information architecture, workflows, interfaces and design systems.',
    to: '/services/product-design',
  },
  {
    title: 'AI Product Design',
    blurb:
      'Design AI-powered experiences that help people understand outputs, make decisions and stay in control.',
    to: '/services/ai-ml-experience',
  },
]

const supporting = [
  { title: 'UX Design Audit', to: '/services/ux-design-audit' },
  { title: '2-Week UX Diagnostic', to: '/services/ux-diagnostic' },
  { title: 'Website Design & Development', to: '/services/website-design-development' },
]

/**
 * SERVICES — typographic split: product and AI design are the practice's
 * core (large editorial rows); audits, diagnostic and website work support
 * them (compact index). No cards, no icons — type carries the section.
 */
export default function Services() {
  return (
    <section className="border-t border-[var(--on-dark-line)] bg-[var(--bg-dark)] px-5 py-16 text-[var(--on-dark)] md:px-10 md:py-24" aria-labelledby="services-heading">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <p className="s-label s-label-on-dark">Services</p>
          <h2 id="services-heading" className="t-sec mt-6 max-w-2xl">
            Product and AI design are the core of the practice.
          </h2>
        </Reveal>
        <ol className="mt-14 border-t border-[var(--on-dark-line)]">
          {primary.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 60} className="border-b border-[var(--on-dark-line)]">
              <div className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-baseline md:gap-8 md:py-10">
                <h3 className="t-sub md:col-span-4">{s.title}</h3>
                <p className="max-w-xl text-[15px] leading-relaxed text-[var(--on-dark-dim)] md:col-span-7">
                  {s.blurb}
                </p>
                <div className="md:col-span-1 md:justify-self-end">
                  <Link to={s.to} className="u-link inline-block text-sm font-semibold text-[var(--brand-on-dark)]">
                    More →
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={120}>
          <p className="t-meta mt-14 text-[var(--on-dark-dim)]">Supporting services</p>
          <ul className="mt-5 border-t border-[var(--on-dark-line)]">
            {supporting.map((s) => (
              <li key={s.title} className="border-b border-[var(--on-dark-line)]">
                <Link
                  to={s.to}
                  className="group flex items-baseline justify-between gap-6 py-4"
                >
                  <span className="text-[16px] font-semibold text-[var(--on-dark)]">{s.title}</span>
                  <span className="u-link shrink-0 text-sm font-semibold text-[var(--brand-on-dark)]">More →</span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-10 max-w-2xl text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
            You work directly with the founder — the person on the call is the person doing the
            design. Brand design and frontend development are delivered as part of product and
            website engagements, not as standalone packages.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
