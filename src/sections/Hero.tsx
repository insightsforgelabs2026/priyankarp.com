import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '@/data/projects'
import { WordReveal } from '@/components/anim'

gsap.registerPlugin(ScrollTrigger)

/**
 * Hero — the brief's primary direction:
 * "Designing brands, products and digital experiences."
 * with the Complexity → Clarity system carried in type, not decoration.
 */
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
          { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1, delay: 0.4 }
        )
      }
    }, ref)
    return () => ctx.revert()
  }, [started])

  return (
    <section ref={ref} className="relative overflow-hidden bg-[var(--bg-primary)]">
      <div className="mx-auto max-w-[1400px] px-5 pb-12 pt-16 md:px-12 md:pt-20">
        <p className="hero-fade rail-label text-[var(--text-secondary)] opacity-0">
          Design · Product · Digital · AI
        </p>

        {/* oversized fluid statement — full width, single h1 */}
        <h1 className="mt-8 md:mt-10 max-w-5xl" aria-label="We design brands, products and digital experiences.">
          <WordReveal
            as="span"
            text="We design brands,"
            className="display-hero block text-[var(--ink)]"
            ariaHidden
          />
          <WordReveal
            as="span"
            text="products and digital"
            className="display-hero block text-[var(--ink)]"
            stagger={0.06}
            ariaHidden
          />
          <WordReveal
            as="span"
            text="experiences."
            className="display-hero accent-text block"
            stagger={0.08}
            ariaHidden
          />
        </h1>

        {/* lede + CTAs */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:mt-10 md:grid-cols-12 md:gap-8">
          <p className="hero-fade max-w-lg text-lg font-normal !leading-relaxed text-[var(--text-secondary)] opacity-0 md:col-span-7">
            From identity and websites to digital products, mobile apps, AI
            experiences and frontend development — we turn complex ideas into
            clear, useful and compelling experiences.
          </p>
          <div className="hero-fade flex flex-col gap-3 opacity-0 sm:flex-row sm:items-center md:col-span-5 md:justify-end md:gap-4">
            <Link to="/work" className="btn-ghost justify-center">
              View Work <span aria-hidden>→</span>
            </Link>
            <Link to="/contact" className="btn-pill justify-center">
              Let's Talk <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        {/* complexity → clarity — the studio's visual argument in one strip */}
        <div className="hero-fade mt-12 border-y border-[var(--border-strong)] py-4 opacity-0 md:mt-14" aria-hidden>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-[13px] font-bold uppercase tracking-[0.14em]">
            <span className="text-[var(--text-muted)] line-through decoration-[var(--text-muted)]/60 decoration-2">Complexity</span>
            <span className="text-[var(--brand)]">→</span>
            <span className="text-[var(--text-secondary)]">Strategy</span>
            <span className="text-[var(--brand)]">→</span>
            <span className="text-[var(--text-secondary)]">Design</span>
            <span className="text-[var(--brand)]">→</span>
            <span className="text-[var(--text-secondary)]">System</span>
            <span className="text-[var(--brand)]">→</span>
            <span className="text-[var(--text-secondary)]">Experience</span>
            <span className="text-[var(--brand)]">→</span>
            <span className="text-[var(--ink)]">Clarity</span>
          </div>
        </div>

        {/* work index — full-width editorial rows with oversized numerals */}
        <div className="hero-fade mt-12 opacity-0 md:mt-14">
          <div className="flex items-baseline justify-between border-b border-[var(--border-strong)] pb-4">
            <p className="rail-label text-[var(--text-secondary)]">Selected work</p>
            <Link to="/work" className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)] transition-colors hover:text-[var(--ink)]">
              All work →
            </Link>
          </div>
          <ul>
            {projects.map((p, i) => (
              <li key={p.slug}>
                <Link
                  to={`/work/${p.slug}`}
                  className="ed-row group flex items-baseline gap-6 py-5 md:gap-12 md:py-6"
                >
                  <span className="index-num text-3xl text-[var(--ink)] md:text-5xl">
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
                  <span aria-hidden className="text-2xl font-bold text-[var(--ink)] md:text-3xl">
                    →
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/contact"
                className="ed-row group flex items-baseline gap-6 py-5 md:gap-12 md:py-6"
              >
                <span className="sec-index text-3xl md:text-5xl">03</span>
                <span className="flex-1">
                  <span className="block text-2xl font-extrabold tracking-[-0.02em] text-[var(--text-secondary)] md:text-4xl">
                    Your project
                  </span>
                  <span className="mt-2 block text-sm font-medium text-[var(--text-muted)]">
                    The third case study
                  </span>
                </span>
                <span aria-hidden className="text-2xl font-bold text-[var(--ink)] md:text-3xl">
                  →
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
