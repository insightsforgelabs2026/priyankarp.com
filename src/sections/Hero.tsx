import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '@/data/projects'
import { WordReveal } from '@/components/anim'

gsap.registerPlugin(ScrollTrigger)

export default function Hero({ started = true }: { started?: boolean }) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!started) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap.fromTo(
          '.hero-fade',
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1, delay: 0.5 }
        )
        // stat count-up
        ref.current?.querySelectorAll<HTMLElement>('.stat-num').forEach((el) => {
          const target = Number(el.dataset.n || '0')
          const suffix = el.dataset.suffix || ''
          const obj = { v: 0 }
          gsap.to(obj, {
            v: target,
            duration: 1.4,
            delay: 1.0,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = `${Math.round(obj.v)}${suffix}`
            },
          })
        })
      }
    }, ref)
    return () => ctx.revert()
  }, [started])

  return (
    <section ref={ref} className="relative overflow-hidden bg-[var(--bg-primary)]">
      <div className="mx-auto max-w-[1400px] px-5 pb-14 pt-24 md:px-12 md:pt-28">
        {/* rail label */}
        <p className="hero-fade rail-label text-[var(--text-secondary)] opacity-0">
          Independent UX &amp; Product Design Studio
        </p>

        {/* oversized fluid statement — full width, single h1 */}
        <h1 className="mt-10 md:mt-14" aria-label="Complex products. Clear experiences.">
          <WordReveal
            as="span"
            text="Complex products."
            className="display-hero block text-[var(--ink)]"
            ariaHidden
          />
          <WordReveal
            as="span"
            text="Clear experiences."
            className="display-hero accent-text block"
            stagger={0.06}
            ariaHidden
          />
        </h1>

        {/* lede + CTAs — left-aligned editorial block */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:mt-16 md:grid-cols-12 md:gap-8">
          <p className="hero-fade max-w-md text-lg font-normal !leading-relaxed text-[var(--text-secondary)] opacity-0 md:col-span-5 md:text-xl">
            Brand strategy, identity, website and product design for ambitious
            teams building digital products.
          </p>
          <div className="hero-fade flex flex-col gap-3 opacity-0 sm:flex-row sm:items-center md:col-span-7 md:justify-end md:gap-4">
            <Link to="/contact" className="btn-pill justify-center">
              Start a Project <span aria-hidden>→</span>
            </Link>
            <Link to="/work" className="btn-ghost justify-center">
              View selected work <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        {/* work index — full-width editorial rows with oversized numerals */}
        <div className="hero-fade mt-20 opacity-0 md:mt-28">
          <div className="flex items-baseline justify-between border-b border-[var(--border-strong)] pb-4">
            <p className="rail-label text-[var(--text-secondary)]">Selected work</p>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
              2023 — 2025
            </p>
          </div>
          <ul>
            {projects.map((p, i) => (
              <li key={p.slug}>
                <Link
                  to={`/work/${p.slug}`}
                  className="ed-row group flex items-baseline gap-6 py-7 md:gap-12 md:py-9"
                >
                  <span className="index-num text-5xl text-[var(--ink)] md:text-7xl">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1">
                    <span className="block text-2xl font-extrabold tracking-[-0.02em] md:text-4xl">
                      {p.name}
                    </span>
                    <span className="mt-2 block text-sm font-medium text-[var(--text-secondary)]">
                      {p.category}
                    </span>
                  </span>
                  <span className="hidden max-w-[240px] text-sm font-medium !leading-snug text-[var(--text-muted)] lg:block">
                    {p.tagline}
                  </span>
                  <span aria-hidden className="text-2xl font-bold text-[var(--blue)] md:text-3xl">
                    →
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/contact"
                className="ed-row group flex items-baseline gap-6 py-7 md:gap-12 md:py-9"
              >
                <span className="sec-index text-5xl md:text-7xl">03</span>
                <span className="flex-1">
                  <span className="block text-2xl font-extrabold tracking-[-0.02em] text-[var(--text-secondary)] md:text-4xl">
                    Your project
                  </span>
                  <span className="mt-2 block text-sm font-medium text-[var(--text-muted)]">
                    The third case study
                  </span>
                </span>
                <span aria-hidden className="text-2xl font-bold text-[var(--blue)] md:text-3xl">
                  →
                </span>
              </Link>
            </li>
          </ul>
        </div>

        {/* credibility strip — ruled columns */}
        <dl className="hero-fade mt-20 grid max-w-4xl grid-cols-1 gap-y-10 border-t border-[var(--border-strong)] pt-10 opacity-0 sm:grid-cols-3 sm:gap-y-0 md:mt-24">
          {[
            { n: 20, suffix: '', label: 'years designing for the web & products' },
            { n: 10, suffix: '+', label: 'years — UX / Product Design' },
            { n: 10, suffix: '+', label: 'years — Web Design / Front-end' },
          ].map((s, i) => (
            <div
              key={s.label}
              className={i > 0 ? 'sm:border-l sm:border-[var(--border)] sm:pl-10' : 'sm:pr-10'}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-6xl font-extrabold !leading-none tracking-[-0.04em] text-[var(--ink)] md:text-7xl">
                <span className="stat-num" data-n={s.n} data-suffix={s.suffix}>
                  0{s.suffix}
                </span>
              </dd>
              <dd className="mt-4 max-w-[200px] text-[13.5px] font-medium !leading-snug text-[var(--text-secondary)]">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
