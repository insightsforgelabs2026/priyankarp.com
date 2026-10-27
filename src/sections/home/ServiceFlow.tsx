import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const stages = [
  {
    t: 'Brand',
    d: 'Identity, typography and visual language — the foundation everything else is built on.',
    to: '/services/website-design-development',
  },
  {
    t: 'Strategy',
    d: 'A short call, then a written scope: the problem, deliverables, timeline and price — agreed before anything starts.',
    to: '/services/ux-diagnostic',
  },
  {
    t: 'UX & UI Design',
    d: 'Research, workflows, information architecture and refined interfaces — for products, AI features and marketing sites.',
    to: '/services/product-design',
  },
  {
    t: 'Website or Product',
    d: 'Designed and built by the same hands — documented design system and developer-ready handoff, or a working frontend.',
    to: '/services/website-design-development',
  },
  {
    t: 'Improvement',
    d: 'UX audits and the 2-Week UX Diagnostic keep the product sharp after launch.',
    to: '/services/ux-design-audit',
  },
]

/**
 * ONE CONNECTED SERVICE SYSTEM. A linear flow showing how the studio's
 * services relate — engage one stage or the whole path. AI product design
 * sits inside the design stage, where it belongs in practice.
 */
export default function ServiceFlow() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="flow-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label">One roof</p>
        </Reveal>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <Reveal delay={60} className="md:col-span-8">
            <h2 id="flow-heading" className="t-sec max-w-2xl text-[var(--ink)]">
              One partner, from first sketch to shipped product.
            </h2>
          </Reveal>
          <Reveal delay={120} className="md:col-span-4">
            <p className="max-w-sm text-[15px] text-[var(--text-secondary)] md:ml-auto">
              Engage one stage or the whole path — every engagement is scoped in writing before it starts.
            </p>
          </Reveal>
        </div>
        <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
          {stages.map((s, i) => (
            <Reveal
              as="li"
              key={s.t}
              delay={i * 70}
              className="relative border-t-[1.5px] border-[var(--ink)] pt-6 lg:pr-7"
            >
              {/* connector arrow between stages on desktop */}
              {i < stages.length - 1 && (
                <span
                  aria-hidden
                  className="absolute -right-2 top-[-7px] hidden text-[13px] font-bold text-[var(--brand)] lg:block"
                >
                  →
                </span>
              )}
              <h3 className="t-sub text-[var(--ink)]">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{s.d}</p>
              <p className="mt-4">
                <Link to={s.to} className="u-link text-[13px] font-semibold text-[var(--brand)]">
                  More →
                </Link>
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
