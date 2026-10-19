import { Reveal } from '@/components/Reveal'

const faqs = [
  {
    q: 'How much does it cost?',
    a: 'Audits from [[REPLACE: $]]. Projects from [[REPLACE: $]]. Every quote is built from a written scope and agreed before work begins — no open-ended retainers, no surprises.',
  },
  {
    q: 'How long does it take?',
    a: 'Projects typically run [[REPLACE: weeks]] weeks, depending on scope. A focused audit is shorter. The timeline is written into the scope, and progress is visible weekly — not saved for a big reveal.',
  },
  {
    q: 'Do you work with early-stage startups?',
    a: 'Yes. Fixed scope and fixed price suit early teams: you know exactly what you’re buying and what it costs before anything starts. If the timing or fit isn’t right, I’ll say so on the first call.',
  },
  {
    q: 'Who does the work?',
    a: 'I do — personally, from the first conversation to the final deliverable. No juniors, no account managers, no handoffs.',
  },
  {
    q: 'What happens if scope changes?',
    a: 'We pause and re-scope in writing. New work gets a written change to the scope, timeline and price before it starts — the original agreement is never quietly stretched.',
  },
  {
    q: 'What should I prepare for the call?',
    a: 'Nothing formal. If you can show the product or the workflow that’s causing trouble, that helps. Twenty minutes is enough for me to give you an honest read on fit.',
  },
  {
    q: 'What types of products do you work on?',
    a: 'B2B SaaS products with workflows that have grown complicated — dashboards, internal tools, multi-role software — plus the websites that sell them.',
  },
  {
    q: 'What does a UX audit include?',
    a: 'A fixed-scope review of your key screens and journeys — a written report with annotated screens, severity-ranked findings and a prioritised roadmap of what to fix first.',
  },
]

/** FAQ — every answer visible, no accordion. */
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
              Before we begin
            </h2>
          </Reveal>
        </div>
        <div className="md:col-span-8">
          <dl className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 40} className="py-6">
                <dt className="text-base font-semibold text-[var(--ink)]">{f.q}</dt>
                <dd className="mt-2 max-w-2xl text-[15px] text-[var(--text-secondary)]">{f.a}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
