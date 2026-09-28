import { Reveal } from '@/components/Reveal'

const principles = [
  {
    t: 'Looks good. Works better.',
    d: 'Visual quality matters. So does what happens after launch.',
  },
  {
    t: 'Simple wins.',
    d: 'If users need instructions for basic tasks, the experience needs work.',
  },
  {
    t: 'Balance matters.',
    d: 'Good design works for users and the business.',
  },
  {
    t: 'AI is a tool.',
    d: 'Use AI to move faster. Keep product judgment human.',
  },
]

/** PHILOSOPHY. How the studio thinks about design. */
export default function About() {
  return (
    <section className="bg-[var(--surface)] px-5 py-16 md:px-10 md:py-24" aria-labelledby="philosophy-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label">Philosophy</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="philosophy-heading" className="t-sec mt-8 max-w-xl text-[var(--ink)]">
            How I think about design
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => (
            <Reveal key={p.t} delay={i * 70} className="bg-[var(--surface)] p-8 md:p-9">
              <h3 className="text-lg font-extrabold tracking-[-0.01em] text-[var(--ink)]">{p.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{p.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
