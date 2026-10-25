import { Reveal } from '@/components/Reveal'

const differentiators = [
  {
    n: '01',
    t: 'Direct founder involvement',
    d: 'Work directly with the person responsible for design and delivery.',
  },
  {
    n: '02',
    t: 'Product thinking beyond visuals',
    d: 'Focus on user needs, workflows, information architecture and usability.',
  },
  {
    n: '03',
    t: 'Design through to development',
    d: 'Connect design decisions with practical implementation.',
  },
]

/** WHAT SETS THIS STUDIO APART. Quiet editorial columns — hairline rules,
 * display numerals, and one strong statement. No panels, no cards. */
export default function About() {
  return (
    <section className="px-5 py-20 md:px-10 md:py-28" aria-labelledby="apart-heading">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-10 border-t-[1.5px] border-[var(--ink)] pt-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal>
              <p className="t-meta text-[var(--brand)]">The studio</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 id="apart-heading" className="t-sec mt-6 text-[var(--ink)]">
                What sets this studio apart.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)]">
                Good design requires more than attractive screens. It takes product understanding, sound
                decisions and attention to how the experience works in practice.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <ol className="border-t border-[var(--border)]">
              {differentiators.map((p, i) => (
                <Reveal
                  as="li"
                  key={p.t}
                  delay={i * 60}
                  className="grid grid-cols-[3.5rem_1fr] gap-5 border-b border-[var(--border)] py-7 md:grid-cols-[5rem_1fr] md:gap-8"
                >
                  <span aria-hidden className="t-sub text-[var(--brand)]">
                    {p.n}
                  </span>
                  <div>
                    <h3 className="t-sub text-[var(--ink)]">{p.t}</h3>
                    <p className="mt-2 max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)]">{p.d}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
