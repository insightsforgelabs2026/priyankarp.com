import { Link } from 'react-router'
import { Fade, WordReveal } from '@/components/anim'
import { services } from '@/data/services'

/**
 * Services — the five categories, each with its complexity → clarity chain.
 * The chain IS the visual: typographic, structural, no decorative icons.
 */
export default function WhatWeDo() {
  return (
    <section className="bg-white px-5 py-16 md:px-12 md:py-24" aria-labelledby="whatwedo-heading">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div>
            <Fade>
              <p className="rail-label text-[var(--text-muted)]">Services</p>
            </Fade>
            <WordReveal
              as="h2"
              text="One design practice. Many ways to solve a problem."
              className="display-sec mt-8 max-w-4xl !normal-case text-[var(--ink)]"
              stagger={0.05}
            />
          </div>
          <Fade>
            <Link to="/services" className="btn-ghost shrink-0">
              Explore services <span aria-hidden>→</span>
            </Link>
          </Fade>
        </div>

        <div className="mt-16 border-b border-[var(--border)] md:mt-20">
          {services.map((c, i) => (
            <Fade key={c.n} delay={i * 0.04}>
              <Link
                to={`/services/${c.title.toLowerCase()}`}
                className="ed-row group grid grid-cols-1 gap-4 py-8 pl-5 md:grid-cols-12 md:gap-6 md:py-10"
                aria-label={`${c.title} — ${c.tagline}`}
              >
                <div className="flex items-baseline gap-5 md:col-span-4">
                  <span className="index-num text-2xl text-[var(--text-muted)]">{c.n}</span>
                  <h3 className="text-3xl font-extrabold !leading-[1.05] tracking-[-0.025em] text-[var(--ink)] md:text-4xl">
                    {c.title}
                  </h3>
                </div>
                <p className="max-w-md text-sm font-medium !leading-relaxed text-[var(--text-secondary)] md:col-span-4 md:self-center">
                  {c.tagline}
                </p>
                <p className="text-[12px] font-bold uppercase tracking-[0.12em] !leading-loose text-[var(--text-muted)] md:col-span-4 md:self-center md:text-right">
                  {c.chain.join(' → ')}
                </p>
              </Link>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  )
}
