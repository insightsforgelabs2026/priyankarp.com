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
    <section className="px-5 py-20 md:px-10 md:py-32" aria-labelledby="problems-heading">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <Reveal>
            <p className="s-label">Problems I help solve</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="problems-heading" className="t-sec mt-8 text-[var(--ink)]">
              When teams usually get in touch.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 max-w-sm text-[15px] text-[var(--text-secondary)]">
              If one of these sounds familiar, the next step is a short conversation — not a proposal
              you have to decode.
            </p>
          </Reveal>
        </div>
        <div className="md:col-span-8">
          <ul className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
            {problems.map((p, i) => (
              <Reveal as="li" key={p} delay={i * 50} className="flex gap-3 border-t border-[var(--border)] pt-5">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]" />
                <span className="text-[15px] leading-relaxed text-[var(--ink)]">{p}</span>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={200}>
            <p className="mt-10 text-[15px] text-[var(--text-secondary)]">
              <Link to="/contact" className="u-link font-semibold text-[var(--brand)]">
                Discuss Your Project →
              </Link>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
