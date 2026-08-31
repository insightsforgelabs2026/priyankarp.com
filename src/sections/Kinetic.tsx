import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Kinetic() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.kin-a',
        { xPercent: 6 },
        {
          xPercent: -10,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
        }
      )
      gsap.fromTo(
        '.kin-b',
        { xPercent: -12 },
        {
          xPercent: 4,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
        }
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="overflow-hidden bg-[var(--signal)] py-24 text-[var(--paper)] md:py-36">
      <p className="mb-10 px-5 font-mono2 text-[11px] md:px-10">
        The belief behind the studio
      </p>
      <div className="select-none whitespace-nowrap">
        <div className="kin-a font-display text-[13vw] leading-[0.9] will-change-transform md:text-[9vw]">
          Good design is invisible — great UX is unforgettable.
        </div>
        <div className="kin-b mt-4 font-display text-[13vw] leading-[0.9] text-transparent will-change-transform md:text-[9vw]" style={{ WebkitTextStroke: '1.5px #eceae5' }}>
          Good design is invisible — great UX is unforgettable.
        </div>
      </div>

      <div className="mt-16 border-t border-white/30 px-5 pt-6 md:px-10">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <span className="font-mono2 text-[11px]">Currently shipping for</span>
          <span className="font-display text-3xl uppercase md:text-5xl">
            DawnPulse <span className="font-mono2 text-sm align-middle">✦</span> FrameworkFirst
          </span>
          <span className="font-mono2 text-[11px]">2026 — ongoing</span>
        </div>
      </div>
    </section>
  )
}
