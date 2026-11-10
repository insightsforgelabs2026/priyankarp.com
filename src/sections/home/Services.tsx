import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const services = [
  {
    title: 'Product Design',
    tagline: 'Turn complicated product problems into clear experiences.',
    to: '/services/product-design',
  },
  {
    title: 'AI Product Design',
    tagline: 'Make AI useful, understandable and trustworthy.',
    to: '/services/ai-ml-experience',
  },
  {
    title: 'UX Design & Audit',
    tagline: 'Find what’s confusing. Fix what matters.',
    to: '/services/ux-design-audit',
  },
  {
    title: '2-Week UX Diagnostic',
    tagline: 'Two weeks. One clear picture of what to fix first.',
    to: '/services/ux-diagnostic',
    meta: 'Fixed scope · 2 weeks · Written findings',
  },
  {
    title: 'Websites & Brand Design',
    tagline: 'Websites designed and built to communicate clearly.',
    to: '/services/website-design-development',
  },
]

/**
 * SERVICES — all five services at equal glance value (competitor conversion
 * pattern: the full menu, scannable in one pass). Typographic editorial rows,
 * no cards; the 2-Week Diagnostic carries its fixed-scope tag so the
 * lowest-friction entry product is visible at a glance.
 */
export default function Services() {
  return (
    <section className="border-t border-[var(--on-dark-line)] bg-[var(--bg-dark)] px-5 py-16 text-[var(--on-dark)] md:px-10 md:py-24" aria-labelledby="services-heading">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <p className="s-label s-label-on-dark">Services</p>
          <h2 id="services-heading" className="t-sec mt-6 max-w-2xl">
            Five services. One senior designer, start to finish.
          </h2>
        </Reveal>
        <ol className="mt-14 border-t border-[var(--on-dark-line)]">
          {services.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 50} className="border-b border-[var(--on-dark-line)]">
              <Link to={s.to} className="group grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:items-baseline md:gap-8 md:py-9">
                <div className="md:col-span-4">
                  <h3 className="t-sub">{s.title}</h3>
                  {'meta' in s && s.meta && (
                    <p className="t-meta mt-3 text-[var(--brand-on-dark)]">{s.meta}</p>
                  )}
                </div>
                <p className="max-w-xl text-[15px] leading-relaxed text-[var(--on-dark-dim)] md:col-span-7">
                  {s.tagline}
                </p>
                <div className="md:col-span-1 md:justify-self-end">
                  <span className="u-link inline-block text-sm font-semibold text-[var(--brand-on-dark)]">
                    More →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={160}>
          <p className="mt-10 max-w-2xl text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
            You work directly with the founder — the person on the call is the person doing the
            design. Every engagement starts with a written scope: deliverables, timeline and
            what you’ll have in hand at the end.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
