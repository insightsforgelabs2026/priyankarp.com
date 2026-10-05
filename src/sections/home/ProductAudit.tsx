import { Reveal } from '@/components/Reveal'

const deliverables = [
  { t: 'Key usability issues', d: 'The specific points where the experience confuses or slows people down.' },
  { t: 'Prioritised recommendations', d: 'Ranked by impact, so the most valuable fixes come first.' },
  { t: 'Practical next steps', d: 'A decision-ready path your team can act on immediately.' },
]

/** PRODUCT AUDIT. Cobalt colour panel — visually distinct, no promotional CTA. */
export default function ProductAudit() {
  return (
    <section className="bg-[var(--brand)] px-5 py-20 text-white md:px-10 md:py-32" aria-labelledby="audit-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="t-meta flex items-center gap-3 text-white/80">
            Product audit
            <span className="h-px w-10 bg-white/40" aria-hidden="true" />
          </p>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <Reveal delay={60}>
              <h2 id="audit-heading" className="t-sec max-w-lg text-white">
                See what needs to change before you rebuild.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/75">
                A focused review of your product’s key screens and journeys, identifying usability issues and
                prioritising practical improvements.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-6">
            <ol className="border-t border-white/25">
              {deliverables.map((d, i) => (
                <Reveal as="li" key={d.t} delay={i * 60} className="border-b border-white/25 py-6">
                  <div className="flex items-baseline gap-5">
                    <span className="text-sm font-bold tracking-[0.08em] text-[var(--lime)]">0{i + 1}</span>
                    <div>
                      <h3 className="text-lg font-semibold tracking-[-0.01em] text-white">{d.t}</h3>
                      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-white/70">{d.d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
