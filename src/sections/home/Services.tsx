import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import { BookCall } from '@/components/BookCall'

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
 * WHAT I DO. Three core services, each with client fit, the problem, the work
 * and a next step — typographic rows on navy. Supporting capabilities stay secondary.
 */
export default function Services() {
  return (
    <section className="bg-[var(--bg-dark)] px-5 py-20 text-[var(--on-dark)] md:px-10 md:py-32" aria-labelledby="services-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label s-label-on-dark">What I do</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="services-heading" className="t-sec mt-8 max-w-2xl">
            Product design, from the problem to the working interface.
          </h2>
        </Reveal>
        <ol className="mt-14 border-t border-[var(--on-dark-line)]">
          {primary.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 60} className="border-b border-[var(--on-dark-line)]">
              <div className="grid grid-cols-1 gap-4 py-9 md:grid-cols-12 md:gap-8 md:py-12">
                <div className="md:col-span-4">
                  <h3 className="text-xl font-semibold tracking-[-0.015em] md:text-2xl">{s.title}</h3>
                  <p className="mt-2 text-[13px] uppercase tracking-[0.08em] text-[var(--on-dark-dim)]">{s.suit}</p>
                </div>
                <div className="md:col-span-3">
                  <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--on-dark-dim)]">The problem</p>
                  <p className="mt-2 text-[15px] text-[var(--on-dark-dim)]">{s.problem}</p>
                </div>
                <div className="md:col-span-3">
                  <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--on-dark-dim)]">The work</p>
                  <p className="mt-2 text-[15px] text-[var(--on-dark-dim)]">{s.work}</p>
                </div>
                <div className="flex items-end md:col-span-2 md:justify-end">
                  <Link
                    to={s.to}
                    className="u-link inline-block text-sm font-semibold text-[var(--brand-on-dark)]"
                    aria-label={`Explore ${s.title}`}
                  >
                    Explore {s.title} →
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={180}>
          <p className="mt-10 text-[15px] text-[var(--on-dark-dim)]">
            <span className="t-meta mr-4 text-[var(--on-dark-dim)]">Also available</span>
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
        <Reveal delay={220}>
          <div className="mt-10">
            <BookCall source="home-services" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
