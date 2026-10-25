import { useState } from 'react'
import { Reveal } from '@/components/Reveal'

const faqs = [
  {
    q: 'What types of products does the studio work on?',
    a: 'SaaS and B2B products, startups building digital products, enterprise teams improving complex software, and AI products that need to be understandable.',
  },
  {
    q: 'What does a UX audit include?',
    a: 'A fixed-scope review of your key screens and journeys over 2–4 weeks — a written report with annotated screens, severity-ranked findings and a prioritised roadmap of what to fix first.',
  },
  {
    q: 'Can you work with our existing product team?',
    a: 'Yes — that’s the usual setup. Work is reviewed with your team weekly, and everything is documented so your designers and developers can carry it forward after the engagement.',
  },
  {
    q: 'Do you offer development as well as design?',
    a: 'Where the scope includes it, yes — final interfaces can be delivered together with a working frontend. Every engagement states clearly in the written scope whether development is included.',
  },
  {
    q: 'What determines project cost and timeline?',
    a: 'Scope. After a short discovery call you receive a written scope with deliverables, timeline and price — agreed before anything starts, with no open-ended retainers.',
  },
  {
    q: 'What does the 2-Week UX Diagnostic include?',
    a: 'A fixed two-week review of your core workflows: a written report with annotated screens, severity-ranked findings, prioritized recommendations, a phased improvement roadmap and a walkthrough call. The scope is fixed; the proposal is tailored to your product.',
  },
  {
    q: 'Do you work with international clients?',
    a: 'Yes — the studio is remote-first and works with product teams in India and internationally. Reviews and walkthroughs run over calls; everything else is documented in writing.',
  },
  {
    q: 'How do you handle timelines and feedback?',
    a: 'Timeline is part of the written scope agreed before anything starts. Work is reviewed with you weekly, so direction is corrected early rather than at the end.',
  },
  {
    q: 'How does an engagement begin?',
    a: 'With a short strategy call about the product, the problem and what success looks like. If it’s a fit, you receive a written scope with deliverables, timeline and price before anything starts.',
  },
  {
    q: 'How does the enquiry process work?',
    a: 'You describe the problem through the contact form. You get an honest read on fit, usually within one working day. If it fits, a written scope follows before any commitment.',
  },
]

/** FAQ — two questions not already answered on this page. */
export default function Faq() {
  const [open, setOpen] = useState<number>(0)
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
          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {faqs.map((f, i) => {
              const expanded = open === i
              return (
                <Reveal key={f.q} delay={i * 50}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-button-${i}`}
                      onClick={() => setOpen(expanded ? -1 : i)}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-semibold text-[var(--ink)]"
                    >
                      {f.q}
                      <span
                        aria-hidden="true"
                        className={`text-xl font-normal text-[var(--brand)] transition-transform duration-300 ${expanded ? 'rotate-45' : ''}`}
                      >
                        +
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    hidden={!expanded}
                    className="pb-6"
                  >
                    <p className="max-w-2xl text-[15px] text-[var(--text-secondary)]">{f.a}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
