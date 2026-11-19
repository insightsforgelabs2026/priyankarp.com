import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const problems = [
  {
    who: 'SaaS founders',
    problem: 'Your MVP needs shaping before development, or the product has outgrown its original design.',
    to: '/services/saas-enterprise-ux',
    link: 'SaaS & Enterprise UX',
  },
  {
    who: 'Enterprise product teams',
    problem: 'Multi-role, high-density software has to hold up under real workloads, and yours is straining.',
    to: '/services/saas-enterprise-ux',
    link: 'SaaS & Enterprise UX',
  },
  {
    who: 'AI product teams',
    problem: 'The AI works technically, but users do not understand it or trust it.',
    to: '/services/ai-product-design',
    link: 'AI Product Design',
  },
]

/**
 * 03 — PROBLEMS SOLVED. Problem-led editorial rows so visitors recognise
 * their own situation, each linking to the relevant service. Content drawn
 * from the real whoFor copy in services.ts.
 */
export default function ProblemsSolved() {
  return (
    <section className="bg-[var(--pale)] px-5 py-16 md:px-10 md:py-28" aria-labelledby="problems-heading">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <h2 id="problems-heading" className="t-sec max-w-2xl text-[var(--ink)]">
            Problems I am brought in to solve.
          </h2>
        </Reveal>
        <ul className="mt-14 border-t border-[var(--border-strong)]/40">
          {problems.map((p, i) => (
            <Reveal as="li" key={p.who} delay={i * 60} className="border-b border-[var(--border-strong)]/40">
              <div className="grid grid-cols-1 gap-3 py-8 md:grid-cols-12 md:items-baseline md:gap-8 md:py-10">
                <h3 className="t-sub text-[var(--ink)] md:col-span-4">{p.who}</h3>
                <p className="max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)] md:col-span-5">
                  {p.problem}
                </p>
                <p className="md:col-span-3 md:text-right">
                  <Link to={p.to} className="u-link text-sm font-semibold text-[var(--brand-text)]">
                    {p.link}
                  </Link>
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
