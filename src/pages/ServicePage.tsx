import { useEffect } from 'react'
import { Link, useParams, Navigate } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import { Fade, WordReveal } from '@/components/anim'
import { services, type Service } from '@/data/services'
import { projects } from '@/data/projects'

/**
 * Service detail pages — one per discipline. Same design system,
 * deliberately different visual temperature per banner (brief §15/§36/§54):
 * Brand = typography-led · Digital = interface-led · Product = pale cobalt
 * AI = deep ink · Creative = expressive editorial.
 */

type Theme = 'ivory' | 'white' | 'pale' | 'dark' | 'creative'

const themes: Record<Service['slug'], Theme> = {
  brand: 'ivory',
  digital: 'white',
  product: 'pale',
  ai: 'dark',
  creative: 'creative',
}

const bannerCls: Record<Theme, string> = {
  ivory: 'bg-[var(--bg-primary)] text-[var(--ink)]',
  white: 'bg-white text-[var(--ink)]',
  pale: 'bg-[var(--pale-cobalt)] text-[var(--ink)]',
  dark: 'bg-[var(--bg-inverse)] text-[var(--on-dark)]',
  creative: 'bg-white text-[var(--ink)]',
}

function BannerVisual({ service, theme }: { service: Service; theme: Theme }) {
  const onDark = theme === 'dark'
  const line = onDark ? 'border-[var(--on-dark-line)]' : 'border-[var(--border)]'
  const dim = onDark ? 'text-[var(--on-dark-dim)]' : 'text-[var(--text-muted)]'
  const accent = onDark ? 'text-[var(--lime)]' : 'text-[var(--brand)]'
  const chip = onDark
    ? 'border-[var(--on-dark-line)] text-[var(--on-dark-dim)]'
    : 'border-[var(--border)] text-[var(--text-secondary)]'

  // The chain IS the graphic: fragments organizing into a system.
  return (
    <div className={`border-y ${line} py-6`} aria-hidden>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        {service.chain.map((step, i) => (
          <span key={step} className="flex items-center gap-4">
            <span
              className={`inline-flex items-center border px-4 py-2 text-[12px] font-bold uppercase tracking-[0.14em] ${chip} ${
                i === service.chain.length - 1
                  ? onDark
                    ? '!border-[var(--lime)] !text-[var(--lime)]'
                    : '!border-[var(--brand)] !text-[var(--brand)]'
                  : ''
              } ${theme === 'creative' && i % 2 === 1 ? '-rotate-2' : ''} ${
                theme === 'creative' && i % 2 === 0 ? 'rotate-1' : ''
              }`}
            >
              {step}
            </span>
            {i < service.chain.length - 1 && (
              <span className={`text-lg font-bold ${accent}`}>→</span>
            )}
          </span>
        ))}
      </div>
      <p className={`mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] ${dim}`}>
        Complexity → Structure → Clarity
      </p>
    </div>
  )
}

export default function ServicePage() {
  const { slug } = useParams()
  const service = services.find((s) => s.slug === slug)

  useEffect(() => {
    initLenis()
  }, [])

  if (!service) return <Navigate to="/services" replace />

  const theme = themes[service.slug]
  const dark = theme === 'dark'
  const related = projects.filter((p) => p.cats.includes(service.title as never))
  const idx = services.indexOf(service)
  const next = services[(idx + 1) % services.length]

  return (
    <Layout>
      {/* unique banner per service */}
      <section className={`px-5 pb-16 pt-28 md:px-12 md:pt-36 ${bannerCls[theme]}`} aria-labelledby="service-hero">
        <div className="mx-auto max-w-[1400px]">
          <Fade>
            <p className={`rail-label ${dark ? 'rail-label-on-dark text-[var(--on-dark-faint)]' : 'text-[var(--text-secondary)]'}`}>
              Services — {service.title}
            </p>
          </Fade>
          <WordReveal
            as="h1"
            text={service.hero}
            className={`display-page mt-8 max-w-4xl !normal-case ${dark ? 'text-[var(--on-dark)]' : 'text-[var(--ink)]'}`}
            stagger={0.05}
          />
          <Fade delay={0.1}>
            <p className={`mt-6 max-w-xl text-lg !leading-relaxed ${dark ? 'text-[var(--on-dark-dim)]' : 'text-[var(--text-secondary)]'}`}>
              {service.tagline}
            </p>
          </Fade>
          <Fade delay={0.15} className="mt-10">
            <BannerVisual service={service} theme={theme} />
          </Fade>
        </div>
      </section>

      {/* problem → response → experience */}
      <section className="bg-[var(--bg-primary)] px-5 py-16 md:px-12 md:py-24" aria-label={`${service.title} — problem and response`}>
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <span className="sec-index text-6xl md:text-7xl" aria-hidden>{service.n}</span>
            <h2 className="mt-6 text-3xl font-bold !leading-[1.1] tracking-[-0.02em] text-[var(--ink)] md:text-4xl">
              {service.title}
            </h2>
            <p className="mt-6 border-l-2 border-[var(--brand)] pl-4 text-base font-medium !leading-relaxed text-[var(--ink)]">
              “{service.problem}”
            </p>
          </div>
          <div className="md:col-span-8">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
              <div>
                <p className="eyebrow text-[var(--brand)]">The response</p>
                <p className="mt-4 text-[15px] !leading-relaxed text-[var(--text-secondary)]">
                  {service.what}
                </p>
                <p className="eyebrow mt-8 text-[var(--text-muted)]">Typical engagement</p>
                <p className="mt-3 text-sm font-medium !leading-relaxed text-[var(--ink)]">
                  {service.engagement}
                </p>
              </div>
              <div>
                <p className="eyebrow text-[var(--text-muted)]">Capabilities</p>
                <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2.5 text-[13px] font-medium text-[var(--ink)]">
                      <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-10 border-t border-[var(--border)] pt-6">
              <p className="text-[15px] !leading-relaxed text-[var(--text-secondary)]">
                <span className="font-bold text-[var(--ink)]">The experience:</span> {service.outcome}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-6">
                <Link to="/contact" className="btn-pill">
                  Let's Talk <span aria-hidden>→</span>
                </Link>
                {related.length > 0 && (
                  <Link to={`/work/${related[0].slug}`} className="u-link text-sm font-bold text-[var(--ink)]">
                    Related work — {related[0].name} <span aria-hidden className="text-[var(--brand)]">→</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* next discipline */}
      <section className="bg-white px-5 py-14 md:px-12" aria-label="Next service">
        <div className="mx-auto max-w-[1400px]">
          <Link to={`/services/${next.slug}`} className="ed-row group flex items-baseline justify-between gap-6 py-8">
            <span>
              <span className="eyebrow text-[var(--text-muted)]">Next discipline</span>
              <span className="mt-3 block text-3xl font-bold tracking-[-0.02em] text-[var(--ink)] md:text-5xl">
                {next.title}
              </span>
              <span className="mt-2 block text-sm font-medium text-[var(--text-secondary)]">
                {next.tagline}
              </span>
            </span>
            <span aria-hidden className="text-3xl font-bold text-[var(--brand)] md:text-4xl">→</span>
          </Link>
        </div>
      </section>
    </Layout>
  )
}
