import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const primary = [
  {
    n: '01',
    title: 'Product Design',
    suit: 'SaaS and B2B product teams whose workflows have grown complicated',
    problem: 'Important tasks take too long, and users get lost between screens.',
    work: 'UX research, workflow analysis, information architecture, user flows, interface design and the design system behind them — through to developer handoff.',
    to: '/services/product-design',
  },
]

const specialisations = [
  {
    n: '02',
    title: 'AI Product UX',
    suit: 'Teams shipping AI features users need to understand, trust and control',
    problem: 'The AI works technically, but users can’t tell what it did, why, or how to correct it.',
    work: 'AI interaction design, output presentation, human review and approval, and error, uncertainty and recovery states — control stays with the user.',
    to: '/services/ai-ml-experience',
  },
  {
    n: '03',
    title: 'UX Audit',
    suit: 'Product teams who suspect the interface is costing them, but can’t prove where',
    problem: 'Usability problems are felt in support tickets and churn long before they’re seen in the product.',
    work: 'A focused review of navigation, workflows and interface usability — findings and practical recommendations you can act on immediately.',
    to: '/services/ux-design-audit',
  },
]

const supporting = [
  { title: 'Websites & Brand Design', to: '/services/website-design-development' },
  { title: '2-Week UX Diagnostic', to: '/services/ux-diagnostic' },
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
              Product design for complex software — with two specialisations.
              Supporting capabilities around it, scoped in writing before anything starts.
            </p>
          </Reveal>
        </div>
        <ol className="mt-14 border-t border-[var(--on-dark-line)]">
          {primary.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 60} className="border-b border-[var(--on-dark-line)]">
              <div className="grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:gap-8 md:py-14">
                <div className="md:col-span-5">
                  <div>
                    <h3 className="t-sec">{s.title}</h3>
                    <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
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
        <Reveal delay={80}>
          <p className="t-meta mt-12 text-[var(--on-dark-dim)]">Specialisations</p>
        </Reveal>
        <ol className="mt-2 border-t border-[var(--on-dark-line)]">
          {specialisations.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 60} className="border-b border-[var(--on-dark-line)]">
              <div className="grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:gap-8 md:py-14">
                <div className="md:col-span-5">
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
