import { Link } from 'react-router'
import { Rollover } from '@/components/Rollover'
import { Reveal } from '@/components/Reveal'

const includes = [
  'A walkthrough of your [2–3 — CONFIRM SCOPE] core workflows, the way your users experience them',
  'Findings tied to your own funnel and support data, not opinion',
  'A ranked fix list: what to fix first, why, and roughly what it costs',
  'A 60-minute walkthrough call with your team',
]

/**
 * THE OFFER — 2-Week UX Diagnostic as the hero offer. Fixed scope, fixed
 * length, written down. Useful whether or not the client hires again.
 */
export default function Offer() {
  return (
    <section id="diagnostic" className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="offer-heading">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <Reveal>
            <p className="t-meta text-[var(--brand)]">The 2-Week UX Diagnostic</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="offer-heading" className="t-sec mt-6 text-[var(--ink)]">
              Find out exactly where your users give up — in two weeks.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)]">
              I go through your product the way your users do — the workflows that matter most —
              and show you exactly where they’re failing and what to fix first.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/services/ux-diagnostic" className="btn">
                <Rollover text="Get a 2-Week UX Diagnostic" />
              </Link>
            </div>
          </Reveal>
        </div>
        <div className="md:col-span-7">
          <Reveal delay={100}>
            <div className="border border-[var(--border)] p-7 md:p-10">
              <h3 className="t-meta text-[var(--text-muted)]">What’s included</h3>
              <ol className="mt-5 space-y-4">
                {includes.map((x) => (
                  <li key={x} className="flex gap-4 border-b border-[var(--border)] pb-4 last:border-0 last:pb-0">
                    <span aria-hidden className="mt-[2px] h-2 w-2 shrink-0 translate-y-2 bg-[var(--brand)]" />
                    <span className="text-[15px] leading-relaxed text-[var(--ink)]">{x}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-7 grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-6 sm:grid-cols-2">
                <div>
                  <p className="t-meta text-[var(--text-muted)]">Timeline</p>
                  <p className="mt-1 font-semibold text-[var(--ink)]">2 weeks from kickoff</p>
                </div>
                <div>
                  <p className="t-meta text-[var(--text-muted)]">Price</p>
                  <p className="mt-1 font-semibold text-[var(--ink)]">[ADD PRICE] — fixed, in writing, before anything starts</p>
                </div>
              </div>
              <p className="mt-7 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                You walk away with a document your team can act on — whether or not you ever hire
                me again.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
