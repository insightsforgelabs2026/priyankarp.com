import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const audiences = [
  {
    n: '01',
    title: 'SaaS founders building or improving a product',
    desc: 'Founders shaping an MVP before development, or whose product has outgrown its original design.',
    to: '/services/saas-enterprise-ux',
  },
  {
    n: '02',
    title: 'Enterprise product teams modernising complex workflows',
    desc: 'Teams dealing with multi-role, high-density software that needs to hold up under real workloads.',
    to: '/services/saas-enterprise-ux',
  },
  {
    n: '03',
    title: 'AI product teams designing features people can trust',
    desc: 'Teams whose AI works technically but confuses users, or founders building an AI-first product.',
    to: '/services/ai-product-design',
  },
]

/**
 * 04 — WHO I WORK WITH. Three editorial rows so visitors self-qualify.
 * Supporting lines are drawn from the real whoFor copy in services.ts.
 */
export default function TargetAudience() {
  return (
    <section className="bg-[var(--pale)] px-5 py-16 md:px-10 md:py-24" aria-labelledby="who-heading">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <h2 id="who-heading" className="t-sec max-w-2xl text-[var(--ink)]">
            Who I work with.
          </h2>
        </Reveal>
        <ol className="mt-14 border-t border-[var(--border-strong)]/40">
          {audiences.map((a, i) => (
            <Reveal as="li" key={a.n} delay={i * 60} className="border-b border-[var(--border-strong)]/40">
              <Link to={a.to} className="group grid grid-cols-1 gap-2 py-7 md:grid-cols-12 md:items-baseline md:gap-8 md:py-9" aria-label={a.title}>
                <span aria-hidden className="font-[var(--font-display)] text-3xl font-bold leading-none tracking-[-0.02em] text-[var(--brand-text)] md:col-span-2 md:text-4xl">
                  {a.n}
                </span>
                <h3 className="t-sub text-[var(--ink)] transition-colors duration-200 group-hover:text-[var(--brand-text)] md:col-span-5">{a.title}</h3>
                <p className="max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)] md:col-span-5">
                  {a.desc}
                </p>
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
