import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { WordReveal } from '@/components/anim'
import { ComplexityClarity } from '@/components/banners'

gsap.registerPlugin(ScrollTrigger)

/**
 * Hero — "We design brands, products and digital experiences."
 * with the studio's signature visual: Complexity → Structure → Clarity.
 * Three boards show the same fragments scattering, aligning, resolving.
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
      <div className="mx-auto max-w-[1400px] px-5 pb-16 pt-16 md:px-12 md:pb-20 md:pt-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* statement */}
          <div className="lg:col-span-7">
            <p className="hero-fade rail-label text-[var(--text-secondary)] opacity-0">
              Design · Product · Digital · AI
            </p>
            <h1 className="mt-8 md:mt-10" aria-label="We design brands, products and digital experiences.">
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
            <p className="hero-fade mt-8 max-w-lg text-lg font-normal !leading-relaxed text-[var(--text-secondary)] opacity-0">
              From identity and websites to digital products, mobile apps, AI
              experiences and frontend development — we turn complex ideas into
              clear, useful and compelling experiences.
            </p>
            <div className="hero-fade mt-9 flex flex-col gap-3 opacity-0 sm:flex-row sm:items-center">
              <Link to="/contact" className="btn-pill justify-center">
                Let's Talk <span aria-hidden>→</span>
              </Link>
              <Link to="/work" className="btn-ghost justify-center">
                View Work <span aria-hidden>→</span>
              </Link>
            </div>
            {/* proof on the first screen — recent shipped work, one line */}
            <p className="hero-fade mt-8 max-w-lg border-t border-[var(--border)] pt-5 text-[13px] font-medium !leading-relaxed text-[var(--text-muted)] opacity-0">
              Recently shipped —{' '}
              <Link to="/work/dawnpulse" className="font-semibold text-[var(--ink)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--brand)] hover:decoration-[var(--brand)]">
                DawnPulse
              </Link>
              , plain-English marketing analytics ·{' '}
              <Link to="/work/framework-first" className="font-semibold text-[var(--ink)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--brand)] hover:decoration-[var(--brand)]">
                Framework First
              </Link>
              , a four-stage learning system.{' '}
              <span className="text-[var(--text-secondary)]">Design and frontend, one accountable hand.</span>
            </p>
          </div>

          {/* signature visual — Complexity → Structure → Clarity */}
          <div className="hero-fade lg:col-span-5 opacity-0">
            <div className="rounded-2xl border border-[var(--border)] bg-white p-5 shadow-[0_1px_0_rgba(17,17,17,0.04)] md:p-7">
              <ComplexityClarity />
              <p className="mt-5 border-t border-[var(--border)] pt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                The same idea — <span className="text-[var(--brand)]">made clear</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
