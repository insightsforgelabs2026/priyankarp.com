import { Link } from 'react-router'
import { faqGroups } from '@/data/faq'
import { Reveal } from '@/components/Reveal'

/** 08 — FAQ. Practical, commercial — first question of each group. */
export default function Faq() {
  const picks = faqGroups.flatMap((g) => g.items.slice(0, 2)).slice(0, 5)
  return (
    <section className="bg-[var(--surface)] px-5 py-16 md:px-10 md:py-24" aria-labelledby="faq-heading">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <Reveal>
            <p className="s-label"><span className="n">10</span> FAQ</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="faq-heading" className="t-sec mt-8 text-[var(--ink)]">
              Practical answers
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <Link to="/faq" className="u-link mt-6 inline-block text-sm font-bold text-[var(--brand)]">
              All questions →
            </Link>
          </Reveal>
        </div>
        <div className="md:col-span-8">
          <dl className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {picks.map((f, i) => (
              <Reveal key={f.q} delay={i * 50} className="py-6">
                <dt className="text-base font-bold text-[var(--ink)]">{f.q}</dt>
                <dd className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)]">{f.a}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
