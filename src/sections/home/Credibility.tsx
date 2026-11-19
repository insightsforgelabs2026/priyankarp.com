import { Reveal } from '@/components/Reveal'

const facts = [
  {
    k: 'Experience',
    v: '18+ years designing digital products, from graphic design to enterprise UX.',
  },
  {
    k: 'Who does the work',
    v: 'Independent senior designer. You work directly with me, not an account layer or a junior team.',
  },
  {
    k: 'Shipped products',
    v: 'Two live products: DawnPulse (client SaaS) and Framework First (my own venture).',
  },
  {
    k: 'Location',
    v: 'Based in India, working with teams worldwide.',
  },
]

const domains = [
  'Enterprise & SaaS',
  'Industrial & Manufacturing',
  'Healthcare',
  'Fintech',
  'Product & Technology',
  'Education & Digital Platforms',
]

/**
 * 02 — CREDIBILITY. Real facts only, structured as editorial hairline rows:
 * short key left, plain statement right. The domain strip lists the six
 * sectors the practice has worked across. No invented claims.
 */
export default function Credibility() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="credibility-heading">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <h2 id="credibility-heading" className="t-sec max-w-2xl text-[var(--ink)]">
            Senior product design. From strategy to shipped experience.
          </h2>
        </Reveal>
        <dl className="mt-14 border-t border-[var(--border)]">
          {facts.map((f, i) => (
            <Reveal key={f.k} delay={i * 50}>
              <div className="grid grid-cols-1 gap-1 border-b border-[var(--border)] py-6 md:grid-cols-12 md:items-baseline md:gap-8">
                <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--brand-text)] md:col-span-3">
                  {f.k}
                </dt>
                <dd className="text-lg font-semibold tracking-[-0.01em] text-[var(--ink)] md:col-span-9">
                  {f.v}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
        <Reveal delay={120}>
          <div className="mt-10 border-t border-[var(--border)] pt-6">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--brand-text)]">
              Sectors I have designed for
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-3 text-left text-[15px] font-semibold text-[var(--ink)] sm:flex sm:flex-wrap">
              {domains.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
