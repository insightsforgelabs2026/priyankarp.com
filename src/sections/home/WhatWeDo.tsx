import { Link } from 'react-router'
import { Fade, WordReveal } from '@/components/anim'
import { services } from '@/data/services'

/**
 * What we do — the product-first hierarchy, made visual (brief §13.4/§28).
 * Product is dominant: full-width, cobalt-railed, largest type.
 * Digital is secondary. Brand is supporting. AI + Creative appear only as
 * specializations, never as equal services.
 */
export default function WhatWeDo() {
  const [product, digital, brand, ai, creative] = services

  return (
    <section className="bg-white px-5 py-16 md:px-12 md:py-24" aria-labelledby="whatwedo-heading">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div>
            <Fade>
              <p className="rail-label text-[var(--text-muted)]">What we do</p>
            </Fade>
            <WordReveal
              as="h2"
              text="A product-design studio, first. Web and brand in support."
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

        <div className="mt-16 grid grid-cols-1 gap-6 md:mt-20 md:grid-cols-12">
          {/* 01 Product — dominant: full width, cobalt rail, largest type */}
          <Fade className="md:col-span-12">
            <Link
              to={`/services/${product.slug}`}
              className="group grid grid-cols-1 gap-8 border-l-4 border-[var(--brand)] bg-[var(--bg-primary)] p-8 transition-colors hover:bg-[var(--pale-cobalt)] md:grid-cols-12 md:p-12"
              aria-label={`${product.title} — ${product.tagline}`}
            >
              <div className="md:col-span-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--brand)]">
                  Primary — the core business
                </p>
                <div className="mt-4 flex items-baseline gap-5">
                  <span className="index-num text-3xl text-[var(--brand)]">{product.n}</span>
                  <h3 className="text-5xl font-bold !leading-[0.95] tracking-[-0.03em] text-[var(--ink)] md:text-7xl" style={{ fontFamily: "'Sora', sans-serif" }}>
                    {product.title}
                  </h3>
                </div>
                <p className="mt-5 max-w-md text-base font-medium !leading-relaxed text-[var(--text-secondary)]">
                  {product.tagline}
                </p>
              </div>
              <div className="md:col-span-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  The problem it answers
                </p>
                <p className="mt-3 text-lg font-semibold !leading-relaxed text-[var(--ink)]">
                  “{product.problem}”
                </p>
                <p className="mt-5 text-[12px] font-bold uppercase tracking-[0.12em] !leading-loose text-[var(--text-muted)]">
                  {product.chain.join(' → ')}
                </p>
              </div>
              <div className="md:col-span-3 md:border-l md:border-[var(--border)] md:pl-8">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  Includes
                </p>
                <ul className="mt-3 space-y-1.5 text-[13px] font-medium text-[var(--text-secondary)]">
                  {['Product strategy', 'UX research', 'UX/UI design', 'Product redesign', 'MVP design', 'Design systems', 'Prototyping'].map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </Link>
          </Fade>

          {/* 02 Digital — secondary */}
          <Fade delay={0.05} className="md:col-span-7">
            <Link
              to={`/services/${digital.slug}`}
              className="group flex h-full flex-col justify-between border border-[var(--border)] bg-white p-8 transition-colors hover:border-[var(--brand)] md:p-10"
              aria-label={`${digital.title} — ${digital.tagline}`}
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  Secondary
                </p>
                <div className="mt-3 flex items-baseline gap-4">
                  <span className="index-num text-xl text-[var(--text-muted)]">{digital.n}</span>
                  <h3 className="text-3xl font-bold tracking-[-0.02em] text-[var(--ink)] md:text-5xl" style={{ fontFamily: "'Sora', sans-serif" }}>
                    {digital.title}
                  </h3>
                </div>
              </div>
              <div className="mt-10 border-t border-[var(--border)] pt-6">
                <p className="text-sm font-semibold !leading-relaxed text-[var(--ink)]">
                  “{digital.problem}”
                </p>
                <p className="mt-2 text-sm font-medium !leading-relaxed text-[var(--text-secondary)]">
                  {digital.tagline}
                </p>
                <p className="mt-5 text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  {digital.chain.join(' → ')}
                </p>
              </div>
            </Link>
          </Fade>

          {/* 03 Brand — supporting */}
          <Fade delay={0.1} className="md:col-span-5">
            <Link
              to={`/services/${brand.slug}`}
              className="group flex h-full flex-col justify-between border border-[var(--border)] bg-white p-8 transition-colors hover:border-[var(--brand)] md:p-10"
              aria-label={`${brand.title} — ${brand.tagline}`}
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  Supporting
                </p>
                <div className="mt-3 flex items-baseline gap-4">
                  <span className="index-num text-xl text-[var(--text-muted)]">{brand.n}</span>
                  <h3 className="text-3xl font-bold tracking-[-0.02em] text-[var(--ink)] md:text-5xl" style={{ fontFamily: "'Sora', sans-serif" }}>
                    {brand.title}
                  </h3>
                </div>
              </div>
              <div className="mt-10 border-t border-[var(--border)] pt-6">
                <p className="text-sm font-semibold !leading-relaxed text-[var(--ink)]">
                  “{brand.problem}”
                </p>
                <p className="mt-2 text-sm font-medium !leading-relaxed text-[var(--text-secondary)]">
                  {brand.tagline}
                </p>
                <p className="mt-5 text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  {brand.chain.join(' → ')}
                </p>
              </div>
            </Link>
          </Fade>

          {/* specializations — quiet, clearly not peers */}
          <Fade delay={0.15} className="md:col-span-12">
            <div className="flex flex-col gap-4 border-t border-[var(--border)] pt-8 md:flex-row md:items-center md:justify-between">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Specializations — folded into the work above, not sold separately
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to={`/services/${ai.slug}`}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] px-4 py-2 text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--ink)] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)]"
                >
                  {ai.title} <span className="font-medium normal-case tracking-normal text-[var(--text-muted)] group-hover:text-[var(--brand)]">— within product</span>
                </Link>
                <Link
                  to={`/services/${creative.slug}`}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] px-4 py-2 text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--ink)] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)]"
                >
                  {creative.title} <span className="font-medium normal-case tracking-normal text-[var(--text-muted)] group-hover:text-[var(--brand)]">— within brand</span>
                </Link>
              </div>
            </div>
          </Fade>
        </div>
      </div>
    </section>
  )
}
