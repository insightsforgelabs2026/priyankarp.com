import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Hero({ started }: { started: boolean }) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!started) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 })
      tl.to('.hero-line > span', {
        y: 0,
        duration: 1.3,
        ease: 'power4.out',
        stagger: 0.12,
      }).fromTo(
        '.hero-meta',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 },
        '-=0.7'
      )
    }, ref)
    return () => ctx.revert()
  }, [started])

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-svh flex-col justify-between px-5 pb-6 pt-28 md:px-10 md:pt-36"
    >
      {/* meta row */}
      <div className="flex items-start justify-between font-mono2 text-[10px] text-[var(--paper-dim)] md:text-xs">
        <p className="hero-meta opacity-0">
          Independent UX design studio
          <br />
          One senior designer. Zero handoffs.
        </p>
        <p className="hero-meta text-right opacity-0">
          20 years of craft
          <br />
          Est. 2006 — Present
        </p>
      </div>

      {/* giant statement */}
      <div className="select-none">
        <h1 className="font-display text-[13vw] leading-[0.86] tracking-[-0.01em] md:text-[11vw]">
          <span className="hero-line mask-line">
            <span className="flex items-center gap-[2vw]">
              <img src="/logo-blue.png" alt="" className="h-[10vw] w-auto md:h-[8vw]" />
              <span>Design that</span>
            </span>
          </span>
          <span className="hero-line mask-line">
            <span className="text-outline">works as hard</span>
          </span>
          <span className="hero-line mask-line">
            <span>
              as you <span className="text-[var(--signal)]">do.</span>
            </span>
          </span>
        </h1>
      </div>

      {/* bottom row */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <p className="hero-meta max-w-md text-base font-light leading-relaxed text-[var(--paper-dim)] opacity-0 md:text-lg">
          PRP® is an independent design studio for UX. Twenty years of agency
          and product experience, working directly with founders and product
          teams — no account managers, no juniors, no handoffs.
        </p>
        <div className="hero-meta flex items-center gap-3 font-mono2 text-[10px] text-[var(--paper-dim)] opacity-0 md:text-xs">
          <span>Scroll to explore</span>
          <span className="inline-block animate-bounce">↓</span>
        </div>
      </div>
    </section>
  )
}
