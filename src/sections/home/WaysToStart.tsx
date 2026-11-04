import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const WAYS = [
  {
    n: '01',
    title: 'Start with a diagnostic',
    desc: 'A fixed two-week diagnostic of your core workflows — usability findings and a prioritized roadmap. Best when you need clarity before committing.',
    to: '/services/ux-diagnostic',
    cta: 'See the diagnostic →',
  },
  {
    n: '02',
    title: 'Start with an audit',
    desc: 'A structured review of an existing product or journey — for larger products or ongoing review needs, scoped to fit.',
    to: '/services/ux-design-audit',
    cta: 'See the audit →',
  },
  {
    n: '03',
    title: 'Start with a conversation',
    desc: 'Product design, AI experience design or a new website — scoped around your stage, timeline and team.',
    to: '/contact',
    cta: 'Discuss your project →',
  },
]

/**
 * WAYS TO START — competitor-brief translation (Minimark "Ways to start" /
 * Origami role-labelled engagements): give visitors three clear, honest entry
 * points instead of one ambiguous contact form.
 */
export default function WaysToStart() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="ways-heading">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <p className="t-meta text-[var(--brand)]">Ways to start</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="ways-heading" className="t-sec mt-6 max-w-2xl text-[var(--ink)]">
            Start where the problem is clearest.
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-px bg-[var(--surface-soft)] md:grid-cols-3">
          {WAYS.map((w, i) => (
            <Reveal key={w.n} delay={80 + i * 60}>
              <div className="flex h-full flex-col bg-[var(--surface)] p-7 md:p-9">
                <span className="t-meta text-[var(--text-muted)]">{w.n}</span>
                <h3 className="mt-4 text-[19px] font-semibold leading-snug text-[var(--ink)]">{w.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[var(--text-secondary)]">{w.desc}</p>
                <Link to={w.to} className="u-link mt-6 inline-block text-[15px] font-semibold text-[var(--brand)]">
                  {w.cta}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
