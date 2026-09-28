import { Reveal } from '@/components/Reveal'

const problems = [
  {
    title: 'Users get stuck',
    body: 'Key flows take too many steps, and people drop off before they reach the part that would have convinced them.',
    solution: 'UX audit and workflow redesign',
  },
  {
    title: 'Products become complicated',
    body: 'Features keep increasing, but nobody is responsible for what the whole thing feels like to use.',
    solution: 'Product design and information architecture',
  },
  {
    title: 'Navigation is unclear',
    body: 'People can’t find what they came for, so they ask support, or they leave.',
    solution: 'Structure before screens',
  },
  {
    title: 'AI is hard to understand or trust',
    body: 'Users can’t tell what the AI did, why, or what to do when it’s wrong.',
    solution: 'AI/ML experience design',
  },
  {
    title: 'Design drifts as teams scale',
    body: 'Screens accumulate, patterns diverge, and every new feature costs more than the last.',
    solution: 'Design systems',
  },
]

/** PROBLEM → SOLUTION. Each problem paired with its design answer. */
export default function Problems() {
  return (
    <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="problems-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label">Problems</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="problems-heading" className="t-sec mt-8 max-w-2xl text-[var(--ink)]">
            Most product problems look different. They come from the same few causes.
          </h2>
        </Reveal>
        <ol className="mt-12 border-t border-[var(--border)]">
          {problems.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 60} className="grid grid-cols-1 gap-4 border-b border-[var(--border)] py-9 md:grid-cols-11 md:gap-8">
              <div className="md:col-span-5">
                <h3 className="t-sub text-[var(--ink)]">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">{p.body}</p>
              </div>
              <div className="border-l-2 border-[var(--brand)] pl-5 md:col-span-6">
                <h4 className="t-meta text-[var(--text-muted)]">What I do about it</h4>
                <p className="mt-2 text-[15px] font-semibold leading-relaxed text-[var(--ink)]">{p.solution}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
