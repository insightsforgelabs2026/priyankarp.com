import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const services = [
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
  {
    title: 'Brand Design',
    blurb:
      'Create a clearer visual identity that gives your business a consistent and recognisable presence.',
    to: '/services/website-design-development',
  },
  {
    title: 'Website Design',
    blurb:
      'Build a website that explains what you offer, communicates your value and helps the right clients take the next step.',
    to: '/services/website-design-development',
  },
]

/**
 * SERVICES — master brief §7.2. Editorial index on navy: concise service
 * blurbs, no large cards, each linking to its relevant page.
 */
export default function Services() {
  return (
    <section className="border-t border-[var(--on-dark-line)] bg-[var(--bg-dark)] px-5 py-16 text-[var(--on-dark)] md:px-10 md:py-24" aria-labelledby="services-heading">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <p className="s-label s-label-on-dark">Services</p>
          <h2 id="services-heading" className="t-sec mt-6 max-w-2xl">
            Design support for your next stage of growth.
          </h2>
        </Reveal>
        <ol className="mt-14 border-t border-[var(--on-dark-line)]">
          {services.map((s, i) => (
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
          <p className="mt-10 max-w-2xl text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
            You work directly with the founder — the person on the call is the person doing the
            design. Product and AI design are the core of the practice; brand, website design and
            frontend development are complementary. A focused
            {' '}<Link to="/services/ux-design-audit" className="u-link font-semibold text-[var(--on-dark)]">UX audit</Link>{' '}
            or{' '}
            <Link to="/services/ux-diagnostic" className="u-link font-semibold text-[var(--on-dark)]">2-week UX diagnostic</Link>{' '}
            is available when you need evidence before committing to a redesign.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
