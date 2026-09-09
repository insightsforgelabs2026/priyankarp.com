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

  // The chain IS the graphic — but each discipline shows it inside its own
  // artifact: an identity tile, a browser, a device, an AI response, a collage.
  const headers: Record<Service['slug'], string> = {
    brand: 'Identity, built step by step',
    digital: 'Shipped as a working site',
    product: 'A product, end to end',
    ai: 'An AI feature that explains itself',
    creative: 'A system with room to play',
  }

  const chain = (
    <>
      <ol>
        {service.chain.map((step, i) => {
          const last = i === service.chain.length - 1
          return (
            <li key={step} className="relative pb-5 pl-8 last:pb-0">
              {i < service.chain.length - 1 && (
                <span aria-hidden className={`absolute left-[7px] top-6 h-full w-px ${onDark ? 'bg-[var(--on-dark-line)]' : 'bg-[var(--border)]'}`} />
              )}
              <span
                aria-hidden
                className={`absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 ${
                  last
                    ? onDark
                      ? 'border-[var(--lime)] bg-[var(--lime)]'
                      : 'border-[var(--brand)] bg-[var(--brand)]'
                    : onDark
                      ? 'border-[var(--on-dark-line)] bg-transparent'
                      : 'border-[var(--border-strong)] bg-transparent'
                }`}
              />
              <span
                className={`text-[13px] font-bold uppercase tracking-[0.14em] ${
                  last ? accent : onDark ? 'text-[var(--on-dark-dim)]' : 'text-[var(--ink)]'
                } ${theme === 'creative' && i % 2 === 1 ? 'inline-block -rotate-1' : ''}`}
              >
                {step}
              </span>
              {last && (
                <span className={`mt-1 block text-[11px] font-semibold normal-case tracking-normal ${dim}`}>
                  The outcome
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </>
  )

  const panel = `rounded-2xl border ${line} p-6 md:p-8 ${onDark ? 'bg-white/5' : 'bg-white'}`
  const head = <p className={`mb-5 text-[10px] font-bold uppercase tracking-[0.2em] ${dim}`}>{headers[service.slug]}</p>

  if (service.slug === 'brand') {
    return (
      <div className={panel} aria-hidden>
        <div className="flex items-center gap-5">
          <span className={`flex h-16 w-16 shrink-0 items-center justify-center border-2 text-2xl font-extrabold ${onDark ? 'border-[var(--lime)] text-[var(--lime)]' : 'border-[var(--brand)] text-[var(--brand)]'}`} style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
            Aa
          </span>
          {head}
        </div>
        {chain}
      </div>
    )
  }

  if (service.slug === 'digital') {
    return (
      <div className={`overflow-hidden rounded-2xl border ${line} ${onDark ? 'bg-white/5' : 'bg-white'}`} aria-hidden>
        <div className={`flex items-center gap-2 border-b ${line} px-5 py-3`}>
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
          <span className={`h-2.5 w-2.5 rounded-full ${onDark ? 'bg-[var(--lime)]' : 'bg-[var(--brand)]'}`} />
          <span className={`ml-3 rounded-md border ${line} px-3 py-1 text-[10px] font-semibold ${dim}`}>
            yourproduct.com
          </span>
        </div>
        <div className="p-6 md:p-8">{head}{chain}</div>
      </div>
    )
  }

  if (service.slug === 'product') {
    return (
      <div className={`rounded-[28px] border-2 p-2 ${onDark ? 'border-[var(--on-dark-line)]' : 'border-[var(--ink)]'}`} aria-hidden>
        <div className={`rounded-[22px] border ${line} p-6 md:p-8 ${onDark ? 'bg-white/5' : 'bg-white'}`}>
          {head}
          {chain}
        </div>
      </div>
    )
  }

  if (service.slug === 'ai') {
    return (
      <div className={panel} aria-hidden>
        {head}
        {chain}
        <div className={`mt-5 border-t ${line} pt-4`}>
          <div className="flex items-center justify-between">
            <span className={`text-[10px] font-bold uppercase tracking-[0.14em] ${dim}`}>Confidence</span>
            <span className={`text-[10px] font-bold ${accent}`}>Stated, not hidden</span>
          </div>
          <div className={`mt-2 h-1.5 w-full rounded-full ${onDark ? 'bg-white/10' : 'bg-[var(--pale-cobalt)]'}`}>
            <div className={`h-full w-3/4 rounded-full ${onDark ? 'bg-[var(--lime)]' : 'bg-[var(--brand)]'}`} />
          </div>
        </div>
      </div>
    )
  }

  // creative — a collage: offset backing card, slight rotation
  return (
    <div className="relative" aria-hidden>
      <div className={`absolute inset-0 rotate-2 rounded-2xl border ${line} ${onDark ? 'bg-white/5' : 'bg-[var(--pale-cobalt)]'}`} />
      <div className={`relative -rotate-1 ${panel}`}>
        {head}
        {chain}
      </div>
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
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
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
          </div>
          <Fade delay={0.15} className="lg:col-span-5">
            <BannerVisual service={service} theme={theme} />
          </Fade>
        </div>
      </section>

      {/* problem → response → experience */}
      <section className="bg-[var(--bg-primary)] px-5 py-16 md:px-12 md:py-24" aria-label={`${service.title} — problem, approach, deliverables`}>
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <span className="sec-index text-6xl md:text-7xl" aria-hidden>{service.n}</span>
            <h2 className="mt-6 text-3xl font-bold !leading-[1.1] tracking-[-0.02em] text-[var(--ink)] md:text-4xl">
              {service.title}
            </h2>
            <p className="eyebrow mt-6 text-[var(--text-muted)]">The problem</p>
            <p className="mt-3 border-l-2 border-[var(--brand)] pl-4 text-base font-medium !leading-relaxed text-[var(--ink)]">
              “{service.problem}”
            </p>
          </div>
          <div className="md:col-span-8">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
              <div>
                <p className="eyebrow text-[var(--brand)]">The approach</p>
                <p className="mt-4 text-[15px] !leading-relaxed text-[var(--text-secondary)]">
                  {service.what}
                </p>
                <p className="eyebrow mt-8 text-[var(--text-muted)]">Typical engagement</p>
                <p className="mt-3 text-sm font-medium !leading-relaxed text-[var(--ink)]">
                  {service.engagement}
                </p>
              </div>
              <div>
                <p className="eyebrow text-[var(--text-muted)]">Deliverables</p>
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
                  Start a project <span aria-hidden>→</span>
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
