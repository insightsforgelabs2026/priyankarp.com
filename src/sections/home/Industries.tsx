import { Reveal } from '@/components/Reveal'

const industries = [
  'Industrial', 'Healthcare', 'E-commerce', 'AI', 'Gaming', 'Digital Marketing', 'Automotive', 'Enterprise',
]

/** INDUSTRIES — 20 years of design experience, stated factually. */
export default function Industries() {
  return (
    <section className="bg-[var(--bg-dark)] px-5 py-16 text-[var(--on-dark)] md:px-10 md:py-24" aria-labelledby="ind-heading">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <Reveal>
            <p className="s-label s-label-on-dark"><span className="n">08</span> Industries</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="ind-heading" className="t-sec mt-6">
              Twenty years, eight industries
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
              Complex problems repeat across domains. The context changes; the discipline of making complicated products clear does not.
            </p>
          </Reveal>
        </div>
        <div className="md:col-span-8">
          <ul className="grid grid-cols-1 gap-px border border-[var(--on-dark-line)] bg-[var(--on-dark-line)] sm:grid-cols-2">
            {industries.map((ind, i) => (
              <Reveal as="li" key={ind} delay={i * 40} className="flex items-baseline gap-4 bg-[var(--bg-dark)] px-7 py-6">
                <span className="t-meta text-[var(--brand-on-dark)]">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-lg font-bold tracking-[-0.01em]">{ind}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
