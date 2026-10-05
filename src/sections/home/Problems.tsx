import { Reveal } from '@/components/Reveal'

const problems = [
  {
    title: 'Workflows that slow people down',
    body: 'Make important tasks easier to understand and complete.',
  },
  {
    title: 'Products that are difficult to navigate',
    body: 'Bring clarity to information architecture and interactions.',
  },
  {
    title: 'AI experiences that are difficult to understand',
    body: 'Design clearer feedback, meaningful controls and appropriate user oversight.',
  },
]

/** PROBLEMS. Editorial numbered rows with a restrained coral accent — no icon cards. */
export default function Problems() {
  return (
    <section className="px-5 py-20 md:px-10 md:py-32" aria-labelledby="problems-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label">Problems</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="problems-heading" className="t-sec mt-8 max-w-2xl text-[var(--ink)]">
            Complexity is a product problem.
          </h2>
        </Reveal>
        <ol className="mt-14 border-t border-[var(--border)]">
          {problems.map((p, i) => (
            <Reveal
              as="li"
              key={p.title}
              delay={i * 60}
              className="group grid grid-cols-[auto_1fr] items-baseline gap-5 border-b border-[var(--border)] py-9 md:grid-cols-12 md:gap-8 md:py-11"
            >
              <span className="inline-block w-fit bg-[var(--coral)] px-2 py-1 text-xs font-bold tracking-[0.08em] text-[var(--ink)] md:col-span-1">
                0{i + 1}
              </span>
              <h3 className="text-xl font-semibold tracking-[-0.015em] text-[var(--ink)] md:col-span-6 md:text-2xl">
                {p.title}
              </h3>
              <p className="col-start-2 max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)] md:col-span-5 md:col-start-8">
                {p.body}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
