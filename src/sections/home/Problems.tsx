import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const problems = [
  'Complex workflows that are difficult for users to understand',
  'Users struggling to complete important tasks in your product',
  'SaaS interfaces that have grown inconsistent over time',
  'AI features that are difficult to trust or control',
  'Websites that do not explain the offer clearly',
  'Product teams that need experienced design support, not another hire to manage',
]

/**
 * PROBLEMS I HELP SOLVE. Practical situations that lead a client to look for
 * design help — each one maps to a service the studio genuinely offers.
 */
export default function Problems() {
  return (
    <section className="bg-[var(--surface-soft)] px-5 py-20 md:px-10 md:py-28" aria-labelledby="problems-heading">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <Reveal>
            <p className="t-meta text-[var(--brand)]">Problems I help solve</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="problems-heading" className="t-sec mt-6 text-[var(--ink)]">
              When teams usually get in touch.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-[var(--text-secondary)]">
              If one of these sounds familiar, the next step is a short conversation — not a proposal
              you have to decode.
            </p>
          </Reveal>
        </div>
        <div className="md:col-span-8">
          <ol className="border-t border-[var(--border-strong)]">
            {problems.map((p, i) => (
              <Reveal
                as="li"
                key={p}
                className="grid grid-cols-[2.75rem_1fr] items-baseline gap-4 border-b border-[var(--border)] py-5"
              >
                <span aria-hidden className="t-meta text-[var(--brand)]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="t-sub max-w-xl text-[var(--ink)]">{p}</span>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={200}>
            <p className="mt-10 text-[15px] text-[var(--text-secondary)]">
              <Link to="/contact" className="u-link font-semibold text-[var(--brand)]">
                Book a Strategy Call →
              </Link>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
