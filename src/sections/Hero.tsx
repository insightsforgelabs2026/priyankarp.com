import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'

export default function Hero({ started = true }: { started?: boolean }) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!started) return
    const ctx = gsap.context(() => {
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
    }, ref)
    return () => ctx.revert()
  }, [started])

  return (
    <section ref={ref} className="relative overflow-hidden bg-[var(--navy)]">
      <div className="relative z-10 mx-auto flex min-h-[92svh] max-w-6xl flex-col justify-center px-5 pb-24 pt-20 md:px-10">
        <p className="hero-fade eyebrow text-[var(--paper-faint)] opacity-0">
          Independent Website & UX Design Studio
        </p>
        <h1 className="mt-7 max-w-4xl text-[2.65rem] font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-6xl md:text-7xl">
          <span className="hero-line mask-line">
            <span>I design websites and digital</span>
          </span>
          <span className="hero-line mask-line">
            <span>
              products that make complex
            </span>
          </span>
          <span className="hero-line mask-line">
            <span>
              things <span className="accent-text">simple.</span>
            </span>
          </span>
        </h1>
        <p className="hero-fade mt-8 max-w-xl text-base font-normal leading-relaxed text-[var(--paper-dim)] opacity-0 md:text-lg">
          Independent design practice focused on website design, UX and digital
          products — backed by 20 years across design and front-end
          development.
        </p>
        <div className="hero-fade mt-10 flex flex-col gap-3 opacity-0 sm:flex-row sm:items-center sm:gap-4">
          <Link to="/contact" className="btn-pill justify-center">
            Start a Project <span aria-hidden>→</span>
          </Link>
          <Link to="/work" className="btn-ghost justify-center">
            View Work
          </Link>
        </div>

        {/* credibility strip */}
        <dl className="hero-fade mt-20 grid max-w-2xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] opacity-0 sm:grid-cols-3">
          {[
            ['20', 'years across digital design'],
            ['10+', 'years — UX / Product Design'],
            ['10+', 'years — Web Design / Front-end'],
          ].map(([v, l]) => (
            <div key={l} className="bg-[rgba(11,11,16,0.7)] px-6 py-6">
              <dt className="sr-only">{l}</dt>
              <dd className="text-3xl font-extrabold text-white">{v}</dd>
              <dd className="mt-1 text-[13px] font-medium text-[var(--paper-dim)]">{l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
