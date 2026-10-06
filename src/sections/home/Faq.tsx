import { useState } from 'react'
import { Link } from 'react-router'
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
]

/** FAQ — two questions not already answered on this page; the rest live on /faq. */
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
          <Reveal delay={120}>
            <Link to="/faq" className="u-link mt-6 inline-block text-sm font-semibold text-[var(--brand)]">
              All questions →
            </Link>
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
                    <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)]">{f.a}</p>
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
