import { Reveal } from '@/components/Reveal'

const rows = [
  {
    k: 'No juniors or handoffs',
    v: 'You work directly with me. The person you talk to does the work, from the first call to the final file.',
  },
  {
    k: 'No padded scopes',
    v: 'If a two-week diagnostic will do, I say so. I do not stretch small problems into long engagements.',
  },
  {
    k: 'No decks instead of shipped work',
    v: 'Deliverables are designed screens and flows your team can build from, not presentations about process.',
  },
  {
    k: 'No disappearances after kickoff',
    v: 'Progress is visible weekly. You always know what is done, what is next and what I need from you.',
  },
]

/**
 * 06.5 — WHAT YOU DON'T GET. Honest exclusions a solo senior practice
 * can guarantee, structured as editorial hairline rows: short key left,
 * plain statement right. Matches the Credibility row pattern.
 */
export default function WhatYouDontGet() {
  return (
    <section className="bg-[var(--pale)] px-5 py-16 md:px-10 md:py-24" aria-labelledby="exclusions-heading">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--brand-text)]">
            What you don’t get
          </p>
          <h2 id="exclusions-heading" className="t-sec mt-4 max-w-2xl text-[var(--ink)]">
            What working with me does not include.
          </h2>
        </Reveal>
        <dl className="mt-14 border-t border-[var(--border-strong)]/40">
          {rows.map((r, i) => (
            <Reveal key={r.k} delay={i * 50}>
              <div className="grid grid-cols-1 gap-1 border-b border-[var(--border-strong)]/40 py-6 md:grid-cols-12 md:items-baseline md:gap-8">
                <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--brand-text)] md:col-span-3">
                  {r.k}
                </dt>
                <dd className="text-lg font-semibold tracking-[-0.01em] text-[var(--ink)] md:col-span-9">
                  {r.v}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
