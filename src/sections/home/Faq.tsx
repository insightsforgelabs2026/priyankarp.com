import { useState } from 'react'
import { Reveal } from '@/components/Reveal'

const faqs = [
  {
    q: 'What types of businesses do you work with?',
    a: 'Startup founders, SaaS businesses, product teams and technology companies — including teams building AI-powered products and established companies improving complex digital products. I work with both Indian and international clients.',
  },
  {
    q: 'Which design services do you offer?',
    a: 'Product design and UX/UI design are the core of the practice, including AI product design. Brand design and website design are complementary services, scoped in writing before anything starts.',
  },
  {
    q: 'Can you work with an existing product or website?',
    a: 'Yes. Most engagements start with something that already exists — a product that has grown complicated, or a website that no longer explains the business well. Improving what you have is the usual starting point, not rebuilding from zero.',
  },
  {
    q: 'Can you collaborate with an internal development team?',
    a: 'Yes. A background across design and front-end development means I speak your developers’ language, and the design work is prepared for a clean handoff — specs, states and the reasoning behind decisions.',
  },
  {
    q: 'How does a project begin?',
    a: 'With a short conversation about your business and the problem you’re trying to solve. If it’s a good fit, you get a written proposal with scope, deliverables and terms before any work starts.',
  },
  {
    q: 'Do you work with clients outside India?',
    a: 'Yes. Engagements run remotely with scheduled calls at times that work across time zones, and everything important is put in writing.',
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
