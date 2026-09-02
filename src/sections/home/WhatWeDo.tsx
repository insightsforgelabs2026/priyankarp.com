import { Link } from 'react-router'
import { Fade, WordReveal } from '@/components/anim'

const capabilities = [
  { n: '01', t: 'UX Research', items: ['User research', 'Usability evaluation', 'UX audits', 'Competitive analysis'] },
  { n: '02', t: 'Product Strategy', items: ['Product direction', 'Information architecture', 'Journey mapping', 'Problem definition'] },
  { n: '03', t: 'Product Design', items: ['UX', 'Interaction design', 'Prototyping', 'Product UI'] },
  { n: '04', t: 'Design Systems', items: ['UI foundations', 'Components', 'Patterns', 'Scalability'] },
  { n: '05', t: 'Digital Experiences', items: ['Website UX', 'Website UI', 'Responsive experiences', 'Conversion-focused experiences'] },
]

/** Services — oversized service names as the visual anchor, cobalt rail hover. */
export default function WhatWeDo() {
  return (
    <section className="bg-white px-5 py-24 md:px-12 md:py-36" aria-labelledby="whatwedo-heading">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Fade className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="rail-label text-[var(--text-muted)]">Services</p>
              <WordReveal
                as="h2"
                text="What you can hire the studio for."
                className="display-sec mt-8 !normal-case text-[var(--ink)]"
                stagger={0.05}
              />
              <p className="mt-7 max-w-sm text-base font-normal !leading-relaxed text-[var(--text-secondary)] md:text-lg">
                Research, strategy, design and systems — one senior practitioner
                across the whole experience, accountable end to end.
              </p>
              <Link to="/services" className="u-link mt-9 inline-block text-base font-bold text-[var(--ink)]">
                Explore services <span aria-hidden className="text-[var(--blue)]">→</span>
              </Link>
            </div>
          </Fade>

          <div className="lg:col-span-8">
            {capabilities.map((c, i) => (
              <Fade key={c.n} delay={i * 0.04}>
                <div className="ed-row grid grid-cols-1 gap-5 py-8 pl-5 last:border-b md:grid-cols-12 md:gap-6 md:py-10">
                  <div className="flex items-baseline gap-5 md:col-span-5">
                    <span className="index-num text-2xl text-[var(--text-muted)]">{c.n}</span>
                    <h3 className="text-3xl font-extrabold !leading-[1.05] tracking-[-0.025em] text-[var(--ink)] md:text-4xl">
                      {c.t}
                    </h3>
                  </div>
                  <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:col-span-7 md:self-center">
                    {c.items.map((it) => (
                      <li key={it} className="flex items-center gap-2.5 text-sm font-medium text-[var(--text-secondary)]">
                        <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-[var(--blue)]" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </Fade>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
