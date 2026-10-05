import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const faqs = [
  {
    q: 'What types of businesses do you work with?',
    a: 'SaaS and B2B product companies, startups building or improving digital products, enterprise teams dealing with complex workflows, and AI product teams who need their features to be understandable.',
  },
  {
    q: 'Can you help improve an existing product?',
    a: 'Yes — most engagements start from something that already exists. An audit of what is working, what is confusing and what is quietly costing you users comes before any redesign.',
  },
  {
    q: 'Do you offer both design and development?',
    a: 'Both, where it helps. Frontend development supports the product work; if you have an engineering team, the deliverable is design they can build from directly.',
  },
  {
    q: 'Can you work with an in-house product or engineering team?',
    a: 'Yes. The studio works alongside in-house teams — leading the design, supporting your designers, or embedding with engineering through implementation.',
  },
  {
    q: 'What happens during a product audit?',
    a: 'A senior review of your key screens and user journeys, ending in prioritised usability findings and practical recommendations. It is a defined professional engagement with a written scope, not a sales call.',
  },
]

/** FAQ — the five questions buyers actually ask before starting. */
export default function Faq() {
  return (
    <section className="bg-[var(--surface)] px-5 py-20 md:px-10 md:py-32" aria-labelledby="faq-heading">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <Reveal>
            <p className="s-label">FAQ</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="faq-heading" className="t-sec mt-8 text-[var(--ink)]">
              Questions before we begin
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <Link to="/faq" className="u-link mt-6 inline-block text-sm font-semibold text-[var(--brand)]">
              All questions →
            </Link>
          </Reveal>
        </div>
        <div className="md:col-span-8">
          <dl className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 50} className="py-6">
                <dt className="text-base font-semibold text-[var(--ink)]">{f.q}</dt>
                <dd className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)]">{f.a}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
