import { Reveal } from '@/components/Reveal'

const principles = [
  {
    t: 'I don’t start with the screen. I start with the problem.',
    d: 'The wrong problem, beautifully designed, is still the wrong problem.',
  },
  {
    t: 'If the workflow is confusing, better colors won’t fix it.',
    d: 'Visual quality matters, but it comes after structure.',
  },
  {
    t: 'Good design has to work for the user and the business.',
    d: 'One without the other doesn’t survive long after launch.',
  },
  {
    t: 'AI is a tool. Product judgment still matters.',
    d: 'Use AI to move faster. Keep the decisions human.',
  },
]

/** PHILOSOPHY. How the studio thinks about design. */
export default function About() {
  return (
    <section className="bg-[var(--surface)] px-5 py-20 md:px-10 md:py-32" aria-labelledby="philosophy-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label">How I think</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="philosophy-heading" className="t-sec mt-8 max-w-xl text-[var(--ink)]">
            How I think about design
          </h2>
        </Reveal>
        <ol className="mt-12">
          {principles.map((p, i) => (
            <Reveal
              as="li"
              key={p.t}
              delay={i * 60}
              className="grid grid-cols-1 gap-2 border-t border-[var(--border)] py-8 last:border-b md:grid-cols-11 md:gap-8"
            >
              <h3 className="text-lg font-extrabold tracking-[-0.01em] text-[var(--ink)] md:col-span-6">{p.t}</h3>
              <p className="max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)] md:col-span-5">{p.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
