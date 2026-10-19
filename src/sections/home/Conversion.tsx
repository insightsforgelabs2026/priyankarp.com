import { Reveal } from '@/components/Reveal'
import { BookCall } from '@/components/BookCall'

/** 02 — PROOF STRIP. Testimonial + metrics, placeholders until supplied. */
export function ProofStrip() {
  return (
    <section className="border-b border-[var(--border)] px-5 py-14 md:px-10 md:py-16" aria-labelledby="proof-heading">
      <h2 id="proof-heading" className="sr-only">Proof</h2>
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-6">
          <blockquote className="max-w-xl">
            <p className="t-sub text-[var(--ink)]">“[[REPLACE: testimonial]]”</p>
            <footer className="t-meta mt-4 text-[var(--text-muted)]">
              [[REPLACE: name, role, company]]
            </footer>
          </blockquote>
          <p className="t-meta mt-6 text-[var(--text-muted)]">Reference available on request.</p>
        </Reveal>
        <Reveal delay={80} className="md:col-span-6">
          <dl className="grid grid-cols-2 gap-8">
            <div>
              <dt className="t-meta text-[var(--text-muted)]">Result</dt>
              <dd className="t-sub mt-2 text-[var(--brand)]">[[REPLACE: metric 1]]</dd>
            </div>
            <div>
              <dt className="t-meta text-[var(--text-muted)]">Result</dt>
              <dd className="t-sub mt-2 text-[var(--brand)]">[[REPLACE: metric 2]]</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

/** 03 — THREE POINTS. Why buying from me is predictable. */
export function ThreePoints() {
  const points = [
    { t: 'Fixed scope', d: 'A written scope and timeline before work starts.' },
    { t: 'Fixed price', d: 'Agreed up front. No open-ended retainers.' },
    { t: 'Founder-led', d: 'No juniors, no account managers.' },
  ]
  return (
    <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="points-heading">
      <h2 id="points-heading" className="sr-only">How engagements work</h2>
      <ol className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
        {points.map((p, i) => (
          <Reveal as="li" key={p.t} delay={i * 60} className="border-t-2 border-[var(--ink)] pt-6">
            <h3 className="text-lg font-semibold tracking-[-0.01em] text-[var(--ink)]">{p.t}</h3>
            <p className="mt-2 max-w-sm text-[15px] text-[var(--text-secondary)]">{p.d}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}

/** 05 — LOW RISK. Why a new studio is a safe bet. */
export function LowRisk() {
  return (
    <section className="bg-[var(--lavender)] px-5 py-14 md:px-10 md:py-20" aria-labelledby="lowrisk-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <h2 id="lowrisk-heading" className="t-sec max-w-2xl text-[var(--ink)]">
            Why a new studio is low-risk.
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <ul className="mt-8 max-w-2xl space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
            <li className="flex items-baseline gap-3">
              <span className="text-[var(--brand)]" aria-hidden>→</span>
              Start with a fixed-price UX audit: small commitment, concrete deliverable.
            </li>
            <li className="flex items-baseline gap-3">
              <span className="text-[var(--brand)]" aria-hidden>→</span>
              Written scope and 50% upfront, so you always know what you’re buying.
            </li>
            <li className="flex items-baseline gap-3">
              <span className="text-[var(--brand)]" aria-hidden>→</span>
              Reference client available: [[REPLACE: name or 'on request']].
            </li>
          </ul>
        </Reveal>
        <Reveal delay={140}>
          <div className="mt-10">
            <BookCall source="low-risk" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/** 08 — PRICING LINE. */
export function PricingLine() {
  return (
    <section className="border-y border-[var(--border)] px-5 py-10 md:px-10 md:py-12" aria-label="Pricing">
      <Reveal className="mx-auto max-w-[1440px]">
        <p className="text-base text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--ink)]">Pricing.</span>{' '}
          Audits from [[REPLACE: $]]. Projects from [[REPLACE: $]], typically [[REPLACE: weeks]] weeks.
          Every quote is built from a written scope, agreed before work begins.
        </p>
      </Reveal>
    </section>
  )
}

/** 10 — FINAL CTA above the footer. */
export function FinalCta() {
  return (
    <section className="bg-[var(--bg-dark)] px-5 py-14 text-[var(--on-dark)] md:px-10 md:py-20" aria-labelledby="final-cta-heading">
      <Reveal className="mx-auto flex max-w-[1440px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 id="final-cta-heading" className="t-sec">Got a workflow your users hate? Tell me about it.</h2>
          <p className="mt-4 text-[15px] text-[var(--on-dark-dim)]">I reply within 24 hours.</p>
        </div>
        <BookCall source="final-cta" className="btn shrink-0" />
      </Reveal>
    </section>
  )
}
