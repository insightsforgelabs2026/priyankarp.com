import { Fade, WordReveal } from '@/components/anim'

const audiences = [
  {
    n: '01',
    t: 'Software consultancies',
    d: 'Senior design capacity for client work — UX/UI, product design, design systems and design-to-code, white-label where appropriate.',
    items: ['Client projects', 'UX/UI & product design', 'Design systems', 'Design-to-code', 'White-label partner work'],
  },
  {
    n: '02',
    t: 'Product companies',
    d: 'From product strategy to shipped interface — SaaS, enterprise and mobile products designed to be trusted, used and scaled.',
    items: ['Product strategy', 'UX & UI', 'SaaS & enterprise', 'Mobile', 'AI products'],
  },
  {
    n: '03',
    t: 'Startups',
    d: 'Brand, MVP, website and product from one hand — the coherence a young company can’t get from three separate vendors.',
    items: ['Brand', 'MVP', 'Website', 'Product & mobile', 'Launch assets'],
  },
  {
    n: '04',
    t: 'Enterprise & large technology organizations',
    d: 'Complex workflows, product modernization and design systems — scalable design for organizations where consistency is the challenge.',
    items: ['Complex workflows', 'Enterprise UX', 'Product modernization', 'Design systems', 'AI experiences'],
  },
]

/** Client types — the four audiences from the brief, addressed directly. */
export default function WhoWeHelp() {
  return (
    <section className="bg-white px-5 py-16 md:px-12 md:py-24" aria-labelledby="whowehelp-heading">
      <div className="mx-auto max-w-[1400px]">
        <Fade>
          <p className="rail-label text-[var(--text-muted)]">Who we work with</p>
        </Fade>
        <WordReveal
          as="h2"
          text="Credible to a founder. Sophisticated enough for an enterprise design leader."
          className="display-sec mt-8 max-w-4xl !normal-case text-[var(--ink)]"
          stagger={0.05}
        />

        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-12 md:mt-20 md:grid-cols-2">
          {audiences.map((a, i) => (
            <Fade key={a.n} delay={i * 0.05}>
              <div className="border-t-2 border-[var(--ink)] pt-7">
                <div className="flex items-baseline gap-5">
                  <span className="index-num text-2xl text-[var(--text-muted)]">{a.n}</span>
                  <h3 className="text-2xl font-extrabold !leading-[1.1] tracking-[-0.02em] text-[var(--ink)] md:text-3xl">
                    {a.t}
                  </h3>
                </div>
                <p className="mt-4 max-w-lg text-sm font-normal !leading-relaxed text-[var(--text-secondary)] md:text-[15px]">
                  {a.d}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {a.items.map((it) => (
                    <li
                      key={it}
                      className="border border-[var(--border)] px-3 py-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--text-secondary)]"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  )
}
