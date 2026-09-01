import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import GradientPlanes from '@/sections/GradientPlanes'
import HeroMock from '@/sections/HeroMock'

gsap.registerPlugin(ScrollTrigger)

export default function Hero({ started = true }: { started?: boolean }) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!started) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (!reduced) {
        const tl = gsap.timeline({ delay: 0.1 })
        tl.to('.hero-line > span', {
          y: 0,
          duration: 1.1,
          ease: 'power4.out',
          stagger: 0.12,
        }).fromTo(
          '.hero-fade',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 },
          '-=0.65'
        )
        // stat count-up
        ref.current?.querySelectorAll<HTMLElement>('.stat-num').forEach((el) => {
          const target = Number(el.dataset.n || '0')
          const suffix = el.dataset.suffix || ''
          const obj = { v: 0 }
          gsap.to(obj, {
            v: target,
            duration: 1.4,
            delay: 0.9,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = `${Math.round(obj.v)}${suffix}`
            },
          })
        })
        gsap.to('.hero-drift', {
          yPercent: -14,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        })
        gsap.to('.hero-grid', {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        })
      }
    }, ref)
    return () => ctx.revert()
  }, [started])

  return (
    <section ref={ref} className="relative overflow-hidden bg-[var(--navy)]">
      {/* geometric banner — drifts slower than content for depth */}
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0">
        <GradientPlanes accent className="h-full w-full opacity-60 md:opacity-100" />
      </div>
      <div className="hero-drift relative z-10 mx-auto flex min-h-[92svh] max-w-6xl flex-col justify-center px-5 pb-24 pt-20 md:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
        <p className="hero-fade eyebrow text-[var(--paper-faint)] opacity-0">
          Independent Website & UX Design Studio — Hyderabad, working worldwide
        </p>
        <h1 className="mt-7 max-w-4xl text-[2.65rem] font-bold !leading-[1.15] tracking-[-0.02em] text-[var(--ink)] sm:text-6xl lg:text-[3.55rem] xl:text-[4rem]">
          <span className="hero-line mask-line">
            <span>I design websites</span>
          </span>
          <span className="hero-line mask-line">
            <span>and digital products</span>
          </span>
          <span className="hero-line mask-line">
            <span>
              that make complex
            </span>
          </span>
          <span className="hero-line mask-line">
            <span>
              things <span className="accent-text draw-line">simple.</span>
            </span>
          </span>
        </h1>
        <p className="hero-fade mt-8 max-w-xl text-base font-normal !leading-relaxed text-[var(--paper-dim)] opacity-0 md:text-lg">
          Independent design practice focused on website design, UX and digital
          products — backed by 20 years across design and front-end
          development.
        </p>
        <div className="hero-fade mt-10 flex flex-col gap-3 opacity-0 sm:flex-row sm:items-center sm:gap-4">
          <Link to="/contact" className="btn-pill justify-center">
            Send Enquiry <span aria-hidden>→</span>
          </Link>
          <Link to="/work" className="btn-ghost justify-center">
            View Work
          </Link>
        </div>
          </div>

          {/* floating product mockups — Stripe-style depth (desktop only) */}
          <div className="hero-fade relative hidden h-[420px] opacity-0 lg:col-span-5 lg:block">
            <HeroMock className="absolute inset-0" />
          </div>
        </div>

        {/* credibility strip — numbers count up when they enter view */}
        <dl className="hero-fade mt-16 grid max-w-2xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] opacity-0 sm:grid-cols-3 lg:mt-10">
          {[
            { n: 20, suffix: '', label: 'years designing for the web & products' },
            { n: 10, suffix: '+', label: 'years — UX / Product Design' },
            { n: 10, suffix: '+', label: 'years — Web Design / Front-end' },
          ].map((s) => (
            <div key={s.label} className="bg-white px-6 py-7">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-5xl font-extrabold !leading-none tracking-[-0.03em] text-[var(--ink)] md:text-6xl">
                <span className="stat-num" data-n={s.n} data-suffix={s.suffix}>
                  0{s.suffix}
                </span>
              </dd>
              <dd className="mt-3 text-[13px] font-medium text-[var(--paper-dim)]">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* scroll cue */}
      <div
        aria-hidden
        className="hero-fade absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 opacity-0"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[var(--paper-faint)]">
          Scroll
        </span>
        <span className="scroll-cue block h-9 w-px bg-[var(--border-strong)]" />
      </div>
    </section>
  )
}
