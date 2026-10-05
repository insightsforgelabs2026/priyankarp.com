import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const deliverables = [
  { t: 'A review of what exists', d: 'Key flows, navigation, hierarchy and the places users get stuck, reviewed screen by screen.' },
  { t: 'Problems found', d: 'The specific points where the experience is confusing, slow or quietly costing you users.' },
  { t: 'Priorities', d: 'What to fix first, ranked by impact — not an endless laundry list.' },
  { t: 'Recommendations and next steps', d: 'Concrete design directions your team can act on, and a decision-ready path forward.' },
]

/** PRODUCT AUDIT. The diagnostic offer — no free-audit gimmick. */
export default function ProductAudit() {
  return (
    <section className="bg-[var(--surface)] px-5 py-20 md:px-10 md:py-32" aria-labelledby="audit-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label">Product audit</p>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal delay={60}>
              <h2 id="audit-heading" className="t-sec max-w-md text-[var(--ink)]">
                Something isn’t working? Start there.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)]">
                A senior review of your product that finds what’s confusing, ranks what to fix first, and ends in a plan you can act on — a professional paid engagement, not a sales call in disguise.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <Link to="/services/ux-design-audit" className="btn mt-8">Request a Product Audit →</Link>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <ul className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2">
              {deliverables.map((d, i) => (
                <Reveal as="li" key={d.t} delay={i * 60} className="bg-[var(--surface)] p-7 md:p-8">
                  <h3 className="text-base font-extrabold tracking-[-0.01em] text-[var(--ink)]">{d.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{d.d}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
