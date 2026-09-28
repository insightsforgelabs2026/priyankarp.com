import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const services = [
  {
    n: '01',
    title: 'Product Design',
    body: 'End-to-end UX and UI for complex software: research, flows, interfaces and the design system behind them — prototyped and validated before anyone commits to build.',
    to: '/services/product',
  },
  {
    n: '02',
    title: 'AI Product Design',
    body: 'AI capabilities designed as product experiences people can trust: clear about what the AI did, why, and what happens when it’s wrong.',
    to: '/services/ai',
  },
  {
    n: '03',
    title: 'UX Audit',
    body: 'A senior review of what exists: what’s working, what’s quietly costing you users, and a prioritized plan for what to fix first.',
    to: '/services/product',
  },
  {
    n: '04',
    title: 'Design Partnership',
    body: 'Ongoing senior design capacity without a hire: continuous product design support, decision-making and delivery, month to month.',
    to: '/services',
  },
]

/** 05 — SERVICES. Professional offerings, not a pricing template. */
export default function Services() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="services-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label"><span className="n">05</span> Services</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="services-heading" className="t-sec mt-8 max-w-xl text-[var(--ink)]">
            What you can hire
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.n} delay={i * 60} className="bg-[var(--bg)] p-8 md:p-10">
              <p className="t-meta text-[var(--brand)]">{s.n}</p>
              <h3 className="t-sub mt-4 text-[var(--ink)]">{s.title}</h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)]">{s.body}</p>
              <Link to={s.to} className="u-link mt-6 inline-block text-sm font-bold text-[var(--brand)]">
                Learn more →
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
