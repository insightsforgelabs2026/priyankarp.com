import { Reveal } from '@/components/Reveal'

const deliverables = [
  { t: 'Review of key screens and user journeys', d: 'The flows that matter most to your product, examined screen by screen.' },
  { t: 'Prioritised usability and UX issues', d: 'The specific points where the experience confuses or slows people down, ranked by impact.' },
  { t: 'Recommendations for practical improvements', d: 'Concrete design directions your team can act on, with a decision-ready path forward.' },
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
                Find out what is holding your product back.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)]">
                A focused UX audit identifies usability issues, confusing workflows and opportunities to improve your product experience — a defined professional service, not a sales call in disguise.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <ul className="grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2">
              {deliverables.map((d, i) => (
                <Reveal as="li" key={d.t} delay={i * 60} className="bg-[var(--surface)] p-7 md:p-8">
                  <h3 className="text-base font-semibold tracking-[-0.01em] text-[var(--ink)]">{d.t}</h3>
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
