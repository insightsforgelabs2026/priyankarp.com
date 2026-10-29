import { Reveal } from '@/components/Reveal'

const pains = [
  {
    t: 'Your trial users complete signup, look at the dashboard once, and never come back.',
    d: 'You’re paying for acquisition and refunding it in churn.',
  },
  {
    t: 'Your support inbox answers the same five “how do I…” questions every week.',
    d: 'Each one is a design decision that failed.',
  },
  {
    t: 'Your team shipped a powerful feature months ago and almost nobody uses it.',
    d: 'The feature works. Finding it and operating it is what’s broken.',
  },
]

/**
 * PAIN — three scenarios a founder can check against their own analytics
 * or support inbox in thirty seconds. No generic problem lists.
 */
export default function Problems() {
  return (
    <section className="bg-[var(--surface-soft)] px-5 py-16 md:px-10 md:py-24" aria-labelledby="problems-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="t-meta text-[var(--brand)]">Sound familiar?</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="problems-heading" className="t-sec mt-6 max-w-2xl text-[var(--ink)]">
            The problems that bring teams here.
          </h2>
        </Reveal>
        <ol className="mt-12 border-t border-[var(--border-strong)]">
          {pains.map((p) => (
            <Reveal as="li" key={p.t} className="border-b border-[var(--border)] py-7">
              <h3 className="t-sub max-w-3xl text-[var(--ink)]">{p.t}</h3>
              <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)]">{p.d}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={200}>
          <p className="mt-10 max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
            If one of these is true, you don’t need a redesign yet. You need to know exactly where
            users are blocked — that’s what the diagnostic is for.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
