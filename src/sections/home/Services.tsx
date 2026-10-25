import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const primary = [
  {
    n: '01',
    title: 'Website Design & Development',
    suit: 'Companies whose website should be winning work, not just existing',
    problem: 'The site doesn’t explain the product clearly, doesn’t build trust, and doesn’t turn visitors into enquiries.',
    work: 'Messaging structure, page design, real interface visuals and a built, fast website — designed and developed by the same hands.',
    to: '/services/website-design-development',
  },
  {
    n: '02',
    title: 'Product Design',
    suit: 'SaaS and B2B product teams whose workflows have grown complicated',
    problem: 'Important tasks take too long, and users get lost between screens.',
    work: 'User journeys, workflow simplification, interface design and the design system behind them.',
    to: '/services/product-design',
  },
]

const supporting = [
  { title: 'AI Product UX', to: '/services/ai-ml-experience' },
  { title: 'UX Audit', to: '/services/ux-design-audit' },
  { title: 'Design Systems', to: '/services/design-systems' },
  { title: 'Branding', to: '/services/saas-branding' },
]

/**
 * WHAT I DO. Editorial index on navy — oversized outlined numerals, service
 * titles set in display type, and problem/work columns as quiet metadata.
 */
export default function Services() {
  return (
    <section className="bg-[var(--bg-dark)] px-5 py-20 text-[var(--on-dark)] md:px-10 md:py-28" aria-labelledby="services-heading">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-8">
            <p className="s-label s-label-on-dark">What I do</p>
            <h2 id="services-heading" className="t-sec mt-6 max-w-2xl">
              Product design, from the problem to the working interface.
            </h2>
          </Reveal>
          <Reveal delay={120} className="md:col-span-4">
            <p className="max-w-sm text-[15px] text-[var(--on-dark-dim)] md:ml-auto">
              Two core engagements, scoped in writing before anything starts. Everything else supports them.
            </p>
          </Reveal>
        </div>
        <ol className="mt-14 border-t border-[var(--on-dark-line)]">
          {primary.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 60} className="border-b border-[var(--on-dark-line)]">
              <div className="grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:gap-8 md:py-14">
                <div className="flex gap-6 md:col-span-5">
                  <span aria-hidden className="idx idx-dark hidden text-[5.5rem] md:block md:text-[7rem]">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="t-sub">{s.title}</h3>
                    <p className="mt-3 max-w-sm text-[13px] uppercase tracking-[0.08em] text-[var(--on-dark-dim)]">
                      {s.suit}
                    </p>
                  </div>
                </div>
                <div className="md:col-span-3">
                  <p className="t-meta text-[var(--on-dark-dim)]">The problem</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--on-dark-dim)]">{s.problem}</p>
                </div>
                <div className="md:col-span-3">
                  <p className="t-meta text-[var(--on-dark-dim)]">The work</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--on-dark-dim)]">{s.work}</p>
                </div>
                <div className="flex items-end md:col-span-1 md:justify-end">
                  <Link
                    to={s.to}
                    className="u-link inline-block text-sm font-semibold text-[var(--brand-on-dark)]"
                  >
                    More →
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={180}>
          <p className="mt-10 text-[15px] text-[var(--on-dark-dim)]">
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
