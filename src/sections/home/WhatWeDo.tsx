import { Link } from 'react-router'
import { Fade } from '@/components/anim'

const capabilities = [
  {
    n: '01',
    t: 'UX Research',
    items: ['User research', 'Usability evaluation', 'UX audits', 'Competitive analysis'],
  },
  {
    n: '02',
    t: 'Product Strategy',
    items: ['Product direction', 'Information architecture', 'Journey mapping', 'Problem definition'],
  },
  {
    n: '03',
    t: 'Product Design',
    items: ['UX', 'Interaction design', 'Prototyping', 'Product UI'],
  },
  {
    n: '04',
    t: 'Design Systems',
    items: ['UI foundations', 'Components', 'Patterns', 'Scalability'],
  },
  {
    n: '05',
    t: 'Digital Experiences',
    items: ['Website UX', 'Website UI', 'Responsive experiences', 'Conversion-focused experiences'],
  },
]

/** Section 05 — What we do: capabilities organized around problem-solving. */
export default function WhatWeDo() {
  return (
    <section className="bg-white px-5 py-24 md:px-10 md:py-32" aria-labelledby="whatwedo-heading">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 lg:grid-cols-12">
        <Fade className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow text-[var(--paper-faint)]">What we do</p>
            <h2
              id="whatwedo-heading"
              className="mt-6 text-4xl font-bold !leading-[1.1] tracking-[-0.015em] text-[var(--ink)] md:text-5xl"
            >
              Capabilities built around <span className="accent-text">difficult problems.</span>
            </h2>
            <p className="mt-6 max-w-sm text-base font-normal !leading-relaxed text-[var(--paper-dim)]">
              Research, strategy, design and systems — one senior practitioner
              across the whole experience, accountable end to end.
            </p>
            <Link to="/services" className="link-tertiary mt-8">
              Explore services <span aria-hidden>→</span>
            </Link>
          </div>
        </Fade>

        <div className="lg:col-span-8">
          {capabilities.map((c, i) => (
            <Fade key={c.n} delay={i * 0.04}>
              <div className="grid grid-cols-1 gap-5 border-t border-[var(--line)] py-8 last:border-b md:grid-cols-12 md:gap-6 md:py-9">
                <div className="flex items-baseline gap-4 md:col-span-4">
                  <span className="text-sm font-extrabold text-[var(--paper-faint)]">{c.n}</span>
                  <h3 className="text-2xl font-bold !leading-[1.2] tracking-[-0.01em] text-[var(--ink)]">
                    {c.t}
                  </h3>
                </div>
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:col-span-8">
                  {c.items.map((it) => (
                    <li key={it} className="flex items-center gap-2.5 text-sm font-medium text-[var(--paper-dim)]">
                      <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--blue)]" />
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
