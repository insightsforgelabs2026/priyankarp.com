import { useState } from 'react'
import { Reveal } from '@/components/Reveal'

const faqs = [
  {
    q: 'Is this an audit full of generic best practices?',
    a: 'No. Every finding is tied to a screen in your product and, where you have data, to your own numbers — funnel drop-offs, support tickets, session recordings. Where no data exists, the finding says so and tells you what to instrument.',
  },
  {
    q: 'What if the findings say our product is fine?',
    a: 'Then that’s the finding, and you’ll have saved a redesign budget. The diagnostic reports what’s there — it isn’t a sales funnel for a bigger engagement.',
  },
  {
    q: 'Do you implement the fixes?',
    a: 'Yes, separately scoped. The diagnostic stands on its own; there’s no obligation to continue.',
  },
  {
    q: 'Who actually does the work?',
    a: 'Me. That’s the whole point — the person you talk to is the person who reviews your product and writes the report.',
  },
  {
    q: 'What do you need from us?',
    a: 'Product access, one stakeholder for the kickoff and walkthrough calls, and whatever analytics or support data you already have.',
  },
]

/** FAQ — two questions not already answered on this page. */
export default function Faq() {
  const [open, setOpen] = useState<number>(0)
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="faq-heading">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 pt-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <Reveal>
            <p className="t-meta text-[var(--brand)]">FAQ</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="faq-heading" className="t-sec mt-6 text-[var(--ink)]">
              Before we begin
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-[var(--text-secondary)]">
              The questions teams usually ask before the first call. Anything else, ask directly.
            </p>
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
                      className="flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span className="t-sub min-w-0 flex-1 break-words text-[var(--ink)]">{f.q}</span>
                      <span
                        aria-hidden="true"
                        className="flex h-5 w-5 shrink-0 items-center justify-center text-xl font-normal leading-none text-[var(--brand)]"
                      >
                        <span className={`transition-transform duration-300 ${expanded ? 'rotate-45' : ''}`}>+</span>
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    hidden={!expanded}
                    className="pb-7 pl-0 md:pl-[2.6rem]"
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
