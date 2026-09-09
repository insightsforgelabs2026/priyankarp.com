import { Link } from 'react-router'
import { Fade, WordReveal } from '@/components/anim'
import { services } from '@/data/services'

/**
 * Services — five disciplines, five different compositions (brief §18:
 * "Do NOT create five identical cards. Use different layouts.").
 * Brand = oversized type · Digital = pale cobalt, chain-first ·
 * Product = split offset · AI = deep ink dark row · Creative = expressive tilt.
 */
export default function WhatWeDo() {
  const [brand, digital, product, ai, creative] = services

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

        <div className="mt-16 grid grid-cols-1 gap-6 md:mt-20 md:grid-cols-12">
          {/* 01 Brand — oversized typography-led panel */}
          <Fade className="md:col-span-7">
            <Link
              to={`/services/${brand.slug}`}
              className="group flex h-full flex-col justify-between border border-[var(--border)] bg-[var(--bg-primary)] p-8 transition-colors hover:border-[var(--brand)] md:p-10"
              aria-label={`${brand.title} — ${brand.tagline}`}
            >
              <div className="flex items-baseline gap-5">
                <span className="index-num text-2xl text-[var(--text-muted)]">{brand.n}</span>
                <h3 className="text-5xl font-bold !leading-[0.95] tracking-[-0.03em] text-[var(--ink)] md:text-7xl" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
                  {brand.title}
                </h3>
              </div>
              <div className="mt-10">
                <p className="max-w-md text-base font-semibold !leading-relaxed text-[var(--ink)]">
                  “{brand.problem}”
                </p>
                <p className="mt-3 max-w-md text-sm font-medium !leading-relaxed text-[var(--text-secondary)]">
                  {brand.tagline}
                </p>
                <p className="mt-6 text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  {brand.chain.join(' → ')}
                </p>
              </div>
            </Link>
          </Fade>

          {/* 02 Digital — pale cobalt, chain leads */}
          <Fade delay={0.05} className="md:col-span-5">
            <Link
              to={`/services/${digital.slug}`}
              className="group flex h-full flex-col justify-between bg-[var(--pale-cobalt)] p-8 transition-colors hover:bg-[#dfe6ff] md:p-10"
              aria-label={`${digital.title} — ${digital.tagline}`}
            >
              <p className="text-[12px] font-bold uppercase tracking-[0.12em] !leading-loose text-[var(--brand)]">
                {digital.chain.join(' → ')}
              </p>
              <div className="mt-12">
                <div className="flex items-baseline gap-4">
                  <span className="index-num text-xl text-[var(--brand)]">{digital.n}</span>
                  <h3 className="text-3xl font-bold tracking-[-0.02em] text-[var(--ink)] md:text-4xl" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
                    {digital.title}
                  </h3>
                </div>
                <p className="mt-4 text-sm font-semibold !leading-relaxed text-[var(--ink)]">
                  “{digital.problem}”
                </p>
                <p className="mt-2 text-sm font-medium !leading-relaxed text-[var(--text-secondary)]">
                  {digital.tagline}
                </p>
              </div>
            </Link>
          </Fade>

          {/* 03 Product — wide offset split */}
          <Fade className="md:col-span-5">
            <Link
              to={`/services/${product.slug}`}
              className="group flex h-full flex-col justify-between border border-[var(--border)] bg-white p-8 transition-colors hover:border-[var(--brand)] md:p-10"
              aria-label={`${product.title} — ${product.tagline}`}
            >
              <div className="flex items-baseline gap-4">
                <span className="index-num text-xl text-[var(--text-muted)]">{product.n}</span>
                <h3 className="text-3xl font-bold tracking-[-0.02em] text-[var(--ink)] md:text-4xl" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
                  {product.title}
                </h3>
              </div>
              <div className="mt-10 border-t border-[var(--border)] pt-6">
                <p className="text-sm font-semibold !leading-relaxed text-[var(--ink)]">
                  “{product.problem}”
                </p>
                <p className="mt-2 text-sm font-medium !leading-relaxed text-[var(--text-secondary)]">
                  {product.tagline}
                </p>
                <p className="mt-5 text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  {product.chain.join(' → ')}
                </p>
              </div>
            </Link>
          </Fade>

          {/* 04 AI — deep ink dark panel, the visual shift of the section */}
          <Fade delay={0.05} className="md:col-span-7">
            <Link
              to={`/services/${ai.slug}`}
              className="group flex h-full flex-col justify-between bg-[var(--bg-inverse)] p-8 transition-colors md:p-10"
              aria-label={`${ai.title} — ${ai.tagline}`}
            >
              <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
                <span className="index-num text-2xl text-[var(--on-dark-faint)]">{ai.n}</span>
                <h3 className="text-5xl font-bold !leading-[0.95] tracking-[-0.03em] text-[var(--on-dark)] md:text-6xl" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
                  {ai.title}
                </h3>
                <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--lime)]">
                  {ai.tagline}
                </span>
              </div>
              <div className="mt-10 max-w-xl">
                <p className="text-base font-medium !leading-relaxed text-[var(--on-dark)]">
                  “{ai.problem}”
                </p>
                <p className="mt-4 text-[12px] font-bold uppercase tracking-[0.12em] !leading-loose text-[var(--on-dark-dim)]">
                  {ai.chain.join(' → ')}
                </p>
              </div>
            </Link>
          </Fade>

          {/* 05 Creative — full-width expressive strip */}
          <Fade className="md:col-span-12">
            <Link
              to={`/services/${creative.slug}`}
              className="group flex flex-col gap-6 border-y-2 border-[var(--ink)] py-8 transition-colors md:flex-row md:items-center md:justify-between md:py-10"
              aria-label={`${creative.title} — ${creative.tagline}`}
            >
              <div className="flex items-baseline gap-5">
                <span className="index-num text-2xl text-[var(--text-muted)]">{creative.n}</span>
                <h3 className="text-4xl font-bold italic tracking-[-0.02em] text-[var(--ink)] md:text-6xl" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
                  {creative.title}
                </h3>
              </div>
              <p className="max-w-sm text-sm font-semibold !leading-relaxed text-[var(--ink)]">
                “{creative.problem}”
                <span className="mt-2 block text-sm font-medium text-[var(--text-secondary)]">
                  {creative.tagline}
                </span>
              </p>
              <p className="flex flex-wrap gap-2">
                {creative.chain.map((c, i) => (
                  <span
                    key={c}
                    className={`inline-block border border-[var(--border-strong)] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--ink)] transition-colors group-hover:border-[var(--brand)] group-hover:text-[var(--brand)] ${
                      i % 2 === 0 ? 'rotate-1' : '-rotate-1'
                    }`}
                  >
                    {c}
                  </span>
                ))}
              </p>
            </Link>
          </Fade>
        </div>
      </div>
    </section>
  )
}
