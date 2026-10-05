import { Reveal } from '@/components/Reveal'

const differentiators = [
  {
    t: 'Direct founder involvement',
    d: 'Work directly with the person responsible for design and delivery.',
  },
  {
    t: 'Product thinking beyond visuals',
    d: 'Focus on user needs, workflows, information architecture and usability.',
  },
  {
    t: 'Design through to development',
    d: 'Connect design decisions with practical implementation.',
  },
]

/** WHAT SETS THIS STUDIO APART. Lavender panel, editorial columns, big numerals. */
export default function About() {
  return (
    <section className="bg-[var(--lavender)] px-5 py-20 md:px-10 md:py-32" aria-labelledby="apart-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="t-meta flex items-center gap-3 text-[var(--brand)]">
            The studio
            <span className="h-px w-10 bg-[var(--brand)]/40" aria-hidden="true" />
          </p>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-12">
          <Reveal delay={60} className="md:col-span-6">
            <h2 id="apart-heading" className="t-sec text-[var(--ink)]">
              What Sets This Studio Apart
            </h2>
          </Reveal>
          <Reveal delay={120} className="md:col-span-6">
            <p className="max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
              Good design requires more than attractive screens. It takes product understanding, sound decisions and
              attention to how the experience works in practice.
            </p>
          </Reveal>
        </div>
        <ol className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {differentiators.map((p, i) => (
            <Reveal as="li" key={p.t} delay={i * 60} className="border-t-2 border-[var(--ink)] pt-6">
              <span className="block text-4xl font-bold tracking-[-0.03em] text-[var(--brand)]">0{i + 1}</span>
              <h3 className="mt-5 text-lg font-semibold tracking-[-0.01em] text-[var(--ink)]">{p.t}</h3>
              <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-[var(--text-secondary)]">{p.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
