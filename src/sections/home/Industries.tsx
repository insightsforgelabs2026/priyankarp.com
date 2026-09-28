import { Reveal } from '@/components/Reveal'
import { industries } from '@/data/industries'
import { IndustryMark } from '@/components/IndustryMarks'

/** INDUSTRIES — 20 years of design experience, stated factually. */
export default function Industries() {
  return (
    <section className="bg-[var(--bg-dark)] px-5 py-16 text-[var(--on-dark)] md:px-10 md:py-24" aria-labelledby="ind-heading">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <Reveal>
            <p className="s-label s-label-on-dark"><span className="n">09</span> Industries</p>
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
              <Reveal as="li" key={ind.name} delay={i * 40} className="flex items-center gap-5 bg-[var(--bg-dark)] px-7 py-6">
                <span className="flex h-12 w-14 shrink-0 items-center justify-center border border-[var(--on-dark-line)] bg-[var(--bg)]" aria-hidden>
                  <IndustryMark mark={ind.mark} />
                </span>
                <span>
                  <span className="block text-lg font-bold tracking-[-0.01em]">{ind.name}</span>
                  <span className="t-meta mt-1 block text-[var(--on-dark-dim)]">{String(i + 1).padStart(2, '0')}</span>
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
