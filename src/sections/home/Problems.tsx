import { Reveal } from '@/components/Reveal'

const problems = [
  {
    title: 'Complex workflows',
    body: 'Make complicated tasks easier to understand and complete.',
  },
  {
    title: 'Disconnected product experiences',
    body: 'Bring structure and consistency to products that have grown difficult to navigate.',
  },
  {
    title: 'Unclear digital experiences',
    body: 'Help people understand products, make decisions and move forward with confidence.',
  },
]

/** PROBLEMS. The three problems the studio solves — brief and specific. */
export default function Problems() {
  return (
    <section className="px-5 py-20 md:px-10 md:py-32" aria-labelledby="problems-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label">Problems</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="problems-heading" className="t-sec mt-8 max-w-2xl text-[var(--ink)]">
            Good products should not feel complicated.
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Complexity gets in the way when people cannot find what they need, understand what to do next or trust
            the experience in front of them.
          </p>
        </Reveal>
        <ol className="mt-12 border-t border-[var(--border)]">
          {problems.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 60} className="grid grid-cols-1 gap-2 border-b border-[var(--border)] py-8 md:grid-cols-11 md:gap-8">
              <h3 className="t-sub text-[var(--ink)] md:col-span-5">{p.title}</h3>
              <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)] md:col-span-6">{p.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
