import { useEffect, useRef } from 'react'

/**
 * Homepage hero background — cinematic, restrained motion:
 * A. slow ambient cobalt/navy light fields, B. fine technical grid with a
 * gentle desktop pointer parallax, C. a few slow drifting particles,
 * D. an occasional low-opacity light sweep.
 * Pure CSS animation (12–25s cycles) + one tiny pointer listener.
 * All decorative: aria-hidden, pointer-events none, disabled under
 * prefers-reduced-motion, and the hero reads fine if nothing animates.
 */
export default function HeroBackground() {
  const gridRef = useRef<HTMLDivElement>(null)

  // Gentle parallax on the grid, desktop pointers only.
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!fine.matches || reduced.matches) return
    const el = gridRef.current
    if (!el) return
    let raf = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 14
        const y = (e.clientY / window.innerHeight - 0.5) * 10
        el.style.setProperty('--grid-px', `${x.toFixed(1)}px`)
        el.style.setProperty('--grid-py', `${y.toFixed(1)}px`)
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  const particles: Array<{ left: string; top: string; size: number; dur: number; delay: number; opacity: number; mobile?: boolean }> = [
    { left: '8%', top: '70%', size: 2, dur: 19, delay: 0, opacity: 0.35 },
    { left: '16%', top: '30%', size: 3, dur: 23, delay: -6, opacity: 0.22 },
    { left: '24%', top: '82%', size: 2, dur: 17, delay: -11, opacity: 0.3, mobile: false },
    { left: '33%', top: '55%', size: 2, dur: 25, delay: -3, opacity: 0.18 },
    { left: '44%', top: '24%', size: 3, dur: 21, delay: -14, opacity: 0.26 },
    { left: '52%', top: '74%', size: 2, dur: 18, delay: -8, opacity: 0.3 },
    { left: '61%', top: '40%', size: 2, dur: 24, delay: -2, opacity: 0.2 },
    { left: '68%', top: '86%', size: 3, dur: 20, delay: -12, opacity: 0.24 },
    { left: '76%', top: '28%', size: 2, dur: 22, delay: -5, opacity: 0.3 },
    { left: '84%', top: '62%', size: 2, dur: 16, delay: -9, opacity: 0.22 },
    { left: '91%', top: '38%', size: 3, dur: 26, delay: -16, opacity: 0.18 },
    { left: '12%', top: '48%', size: 2, dur: 27, delay: -7, opacity: 0.2, mobile: false },
    { left: '58%', top: '12%', size: 2, dur: 15, delay: -4, opacity: 0.26, mobile: false },
    { left: '88%', top: '78%', size: 2, dur: 21, delay: -13, opacity: 0.24, mobile: false },
  ]

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* base */}
      <div className="absolute inset-0 bg-[#07071a]" />

      {/* B. fine technical grid — slow seamless drift + pointer parallax */}
      <div
        ref={gridRef}
        className="hero-grid absolute -inset-14 opacity-[0.18]"
      >
        <svg className="h-full w-full">
          <defs>
            <pattern id="hero-fg" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M48 0H0v48" fill="none" stroke="rgba(139,139,255,0.10)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-fg)" />
        </svg>
      </div>

      {/* A. ambient light fields — large, soft, almost imperceptible drift */}
      <div
        className="hero-light-a absolute -left-48 -top-48 h-[620px] w-[620px] rounded-full"
        style={{ background: 'radial-gradient(closest-side, rgba(23,23,232,0.42), transparent)' }}
      />
      <div
        className="hero-light-b absolute -right-56 top-1/4 h-[700px] w-[700px] rounded-full"
        style={{ background: 'radial-gradient(closest-side, rgba(38,38,120,0.5), transparent)' }}
      />
      <div
        className="hero-light-c absolute -bottom-56 left-1/4 h-[560px] w-[560px] rounded-full"
        style={{ background: 'radial-gradient(closest-side, rgba(23,23,232,0.22), transparent)' }}
      />

      {/* D. occasional soft light sweep — visible for a few seconds each cycle */}
      <div
        className="hero-sweep absolute inset-y-0 left-0 w-1/3"
        style={{
          background:
            'linear-gradient(100deg, transparent 0%, rgba(120,130,255,0.07) 45%, rgba(120,130,255,0.12) 50%, rgba(120,130,255,0.07) 55%, transparent 100%)',
        }}
      />

      {/* C. floating particles — few, tiny, slow */}
      {particles.map((p, i) => (
        <span
          key={i}
          className={`hero-particle absolute rounded-full bg-[#aab0ff] ${p.mobile === false ? 'hidden md:block' : ''}`}
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            opacity: p.opacity * 0.6,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      {/* depth: fade to page ground at bottom */}
      <div
        className="absolute inset-x-0 bottom-0 h-40"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(7,7,26,0.9))' }}
      />
    </div>
  )
}
