import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { WordReveal } from '@/components/anim'

gsap.registerPlugin(ScrollTrigger)

/**
 * Hero — "We design brands, products and digital experiences."
 * with the studio's signature visual: Complexity → Structure → Clarity.
 * Three boards show the same fragments scattering, aligning, resolving.
 */

type Frag = { x: number; y: number; w: number; h: number; r: number; cls: string }

const INK = 'border border-[var(--ink)]'
const PALE = 'bg-[var(--pale-cobalt)] border border-[var(--brand)]/40'
const COBALT = 'bg-[var(--brand)]'

// the same nine elements in three states
const complexity: Frag[] = [
  { x: 8, y: 12, w: 30, h: 10, r: -14, cls: INK },
  { x: 52, y: 6, w: 22, h: 22, r: 9, cls: PALE },
  { x: 20, y: 38, w: 14, h: 14, r: 24, cls: INK },
  { x: 58, y: 42, w: 34, h: 8, r: -7, cls: INK },
  { x: 10, y: 62, w: 26, h: 12, r: 12, cls: PALE },
  { x: 66, y: 66, w: 16, h: 16, r: -20, cls: INK },
  { x: 34, y: 78, w: 38, h: 9, r: 5, cls: INK },
  { x: 80, y: 26, w: 10, h: 10, r: 30, cls: COBALT },
  { x: 44, y: 26, w: 8, h: 18, r: -32, cls: INK },
]
const structure: Frag[] = [
  { x: 10, y: 12, w: 30, h: 10, r: -3, cls: INK },
  { x: 52, y: 10, w: 22, h: 22, r: 2, cls: PALE },
  { x: 12, y: 38, w: 14, h: 14, r: 3, cls: INK },
  { x: 56, y: 44, w: 34, h: 8, r: -1, cls: INK },
  { x: 10, y: 62, w: 26, h: 12, r: 2, cls: PALE },
  { x: 66, y: 66, w: 16, h: 16, r: -2, cls: INK },
  { x: 34, y: 80, w: 38, h: 9, r: 0, cls: INK },
  { x: 80, y: 26, w: 10, h: 10, r: 4, cls: COBALT },
  { x: 44, y: 28, w: 8, h: 18, r: -4, cls: INK },
]
const clarity: Frag[] = [
  { x: 10, y: 12, w: 36, h: 10, r: 0, cls: INK },
  { x: 54, y: 12, w: 36, h: 10, r: 0, cls: INK },
  { x: 10, y: 34, w: 17, h: 17, r: 0, cls: PALE },
  { x: 33, y: 34, w: 17, h: 17, r: 0, cls: PALE },
  { x: 56, y: 34, w: 34, h: 17, r: 0, cls: INK },
  { x: 10, y: 63, w: 55, h: 12, r: 0, cls: INK },
  { x: 71, y: 63, w: 19, h: 12, r: 0, cls: COBALT },
  { x: 10, y: 84, w: 80, h: 6, r: 0, cls: PALE },
  { x: 0, y: 0, w: 0, h: 0, r: 0, cls: '' },
]

function Board({ frags, label, final }: { frags: Frag[]; label: string; final?: boolean }) {
  return (
    <figure className="flex min-w-0 flex-col gap-2">
      <div
        className={`relative aspect-[5/4] w-full border bg-white ${
          final ? 'border-[var(--brand)]' : 'border-[var(--border)]'
        }`}
      >
        {frags.map((f, i) =>
          f.w === 0 ? null : (
            <span
              key={i}
              className={`absolute block ${f.cls}`}
              style={{
                left: `${f.x}%`,
                top: `${f.y}%`,
                width: `${f.w}%`,
                height: `${f.h}%`,
                transform: `rotate(${f.r}deg)`,
              }}
            />
          )
        )}
      </div>
      <figcaption
        className={`text-[10px] font-bold uppercase tracking-[0.18em] ${
          final ? 'text-[var(--brand)]' : 'text-[var(--text-muted)]'
        }`}
      >
        {label}
      </figcaption>
    </figure>
  )
}

function HeroVisual() {
  return (
    <div
      className="hero-fade mx-auto grid max-w-md grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 opacity-0 sm:gap-3 md:max-w-none"
      aria-hidden
    >
      <Board frags={complexity} label="Complexity" />
      <span className="pb-6 text-xl font-bold text-[var(--brand)]">→</span>
      <Board frags={structure} label="Structure" />
      <span className="pb-6 text-xl font-bold text-[var(--brand)]">→</span>
      <Board frags={clarity} label="Clarity" final />
    </div>
  )
}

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
          </div>

          {/* signature visual — Complexity → Structure → Clarity */}
          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  )
}
