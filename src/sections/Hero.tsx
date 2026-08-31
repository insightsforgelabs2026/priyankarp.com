import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import Stars from '@/sections/Cosmos'
import { scrollToId } from '@/lib/scroll'

const stats = [
  { value: '20+', label: 'Years of UX practice' },
  { value: '40+', label: 'Products shipped' },
  { value: '02', label: 'Clients engaged now' },
  { value: '01', label: 'Senior designer, always' },
]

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
        stagger: 0.14,
      }).fromTo(
        '.hero-fade',
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.09 },
        '-=0.75'
      )
    }, ref)
    return () => ctx.revert()
  }, [started])

  return (
    <section ref={ref} id="top" className="cosmos relative overflow-hidden">
      <Stars count={70} />
      <div className="planet" aria-hidden />

      <div className="relative z-10 flex min-h-svh flex-col items-center justify-center px-5 pb-40 pt-32 text-center md:pb-48">
        <span className="hero-fade mb-8 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[rgba(226,230,246,0.04)] px-4 py-1.5 font-mono2 text-[10px] uppercase tracking-[0.14em] text-[var(--paper-dim)] opacity-0 md:text-[11px]">
          <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-[var(--violet)]" />
          Independent UX Design Studio
        </span>

        <h1 className="max-w-5xl text-[11.5vw] font-extralight leading-[1.04] tracking-[-0.02em] text-white sm:text-6xl md:text-7xl lg:text-[84px]">
          <span className="hero-line mask-line">
            <span>
              Enterprise-grade <span className="grad-text font-light">UX,</span>
            </span>
          </span>
          <span className="hero-line mask-line">
            <span>designed by one senior hand.</span>
          </span>
        </h1>

        <p className="hero-fade mt-8 max-w-xl text-base font-light leading-relaxed text-[var(--paper-dim)] opacity-0 md:text-lg">
          Twenty years of design craft, focused on one thing: making complex
          products feel simple. No juniors, no handoffs — just senior UX that
          ships.
        </p>

        <div className="hero-fade mt-10 flex flex-col items-center gap-4 opacity-0 sm:flex-row">
          <a href="mailto:hello@priyankarp.com?subject=UX consultation" data-cursor="Book" className="btn-pill">
            Schedule a UX consultation <span aria-hidden>→</span>
          </a>
          <button
            onClick={() => scrollToId('#work')}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-6 py-3 text-sm font-light text-[var(--paper)] transition-colors hover:border-[var(--violet)] hover:text-white"
          >
            See client work
          </button>
        </div>
      </div>

      {/* stats strip */}
      <div className="relative z-10 border-t border-[var(--line)] bg-[rgba(5,7,15,0.55)] backdrop-blur-sm">
        <div className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={i}
              className="hero-fade flex flex-col items-center gap-1 border-r border-[var(--line)] px-4 py-7 opacity-0 last:border-r-0 md:py-9 [&:nth-child(2)]:border-r-0 md:[&:nth-child(2)]:border-r"
            >
              <span className="grad-text text-3xl font-light md:text-4xl">{s.value}</span>
              <span className="font-mono2 text-[9px] uppercase tracking-[0.12em] text-[var(--paper-dim)] md:text-[10px]">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
