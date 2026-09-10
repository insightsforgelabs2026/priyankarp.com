import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { WordReveal } from '@/components/anim'

gsap.registerPlugin(ScrollTrigger)

type Frag = { x: number; y: number; w: number; h: number; r: number; cls: string }
const INK = 'border border-[var(--ink)]'
const PALE = 'bg-[var(--pale-cobalt)] border border-[var(--brand)]/40'
const COBALT = 'bg-[var(--brand)]'
const STAGES: { label: string; frags: Frag[] }[] = [
  {
    label: 'Complexity',
    frags: [
      { x: 8, y: 12, w: 30, h: 10, r: -14, cls: INK }, { x: 52, y: 6, w: 22, h: 22, r: 9, cls: PALE },
      { x: 20, y: 38, w: 14, h: 14, r: 24, cls: INK }, { x: 58, y: 42, w: 34, h: 8, r: -7, cls: INK },
      { x: 10, y: 62, w: 26, h: 12, r: 12, cls: PALE }, { x: 66, y: 66, w: 16, h: 16, r: -20, cls: INK },
      { x: 34, y: 78, w: 38, h: 9, r: 5, cls: INK }, { x: 80, y: 26, w: 10, h: 10, r: 30, cls: COBALT },
    ],
  },
  {
    label: 'Structure',
    frags: [
      { x: 10, y: 12, w: 30, h: 10, r: -3, cls: INK }, { x: 52, y: 10, w: 22, h: 22, r: 2, cls: PALE },
      { x: 12, y: 38, w: 14, h: 14, r: 3, cls: INK }, { x: 56, y: 44, w: 34, h: 8, r: -1, cls: INK },
      { x: 10, y: 62, w: 26, h: 12, r: 2, cls: PALE }, { x: 66, y: 66, w: 16, h: 16, r: -2, cls: INK },
      { x: 34, y: 80, w: 38, h: 9, r: 0, cls: INK }, { x: 80, y: 26, w: 10, h: 10, r: 4, cls: COBALT },
    ],
  },
  {
    label: 'Clarity',
    frags: [
      { x: 10, y: 12, w: 36, h: 10, r: 0, cls: INK }, { x: 54, y: 12, w: 36, h: 10, r: 0, cls: INK },
      { x: 10, y: 34, w: 17, h: 17, r: 0, cls: PALE }, { x: 33, y: 34, w: 17, h: 17, r: 0, cls: PALE },
      { x: 56, y: 34, w: 34, h: 17, r: 0, cls: INK }, { x: 10, y: 63, w: 55, h: 12, r: 0, cls: INK },
      { x: 71, y: 63, w: 19, h: 12, r: 0, cls: COBALT }, { x: 10, y: 84, w: 80, h: 6, r: 0, cls: PALE },
    ],
  },
]

/** Signature demonstration — one board that visibly resolves complexity into clarity, on loop. */
function ComplexityDemo() {
  const [stage, setStage] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStage(2)
      return
    }
    const id = window.setInterval(() => setStage((s) => (s + 1) % 3), 2400)
    return () => window.clearInterval(id)
  }, [])
  const cur = STAGES[stage]
  const final = stage === 2
  return (
    <div>
      <div className={`relative aspect-[4/3] w-full bg-white transition-colors duration-700 ${final ? 'border-2 border-[var(--brand)]' : 'border border-[var(--border)]'}`}>
        {cur.frags.map((f, i) => (
          <span
            key={i}
            className={`absolute block transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${f.cls}`}
            style={{ left: `${f.x}%`, top: `${f.y}%`, width: `${f.w}%`, height: `${f.h}%`, transform: `rotate(${f.r}deg)` }}
          />
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
          {STAGES.map((s, i) => (
            <span key={s.label}>
              <span className={i === stage ? 'text-[var(--brand)]' : undefined}>{s.label}</span>
              {i < STAGES.length - 1 && <span aria-hidden className="mx-1.5 text-[var(--border-strong)]">→</span>}
            </span>
          ))}
        </p>
        <div className="flex gap-1.5" aria-hidden>
          {STAGES.map((s, i) => (
            <span key={s.label} className={`h-1.5 w-1.5 rounded-full transition-colors duration-500 ${i === stage ? 'bg-[var(--brand)]' : 'bg-[var(--border-strong)]'}`} />
          ))}
        </div>
      </div>
      <span className="sr-only">A demonstration: scattered fragments organize into structure, then resolve into clarity.</span>
    </div>
  )
}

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
    <section ref={ref} className="relative overflow-hidden bg-[var(--bg-primary)] px-5 md:px-12">
      <div className="mx-auto max-w-[1400px] pb-16 pt-16 md:pb-20 md:pt-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* statement */}
          <div className="lg:col-span-7">
            <p className="hero-fade rail-label text-[var(--text-secondary)] opacity-0">
              Product-first design studio
            </p>
            <h1 className="mt-8 md:mt-10" aria-label="We design digital products that make complexity clear.">
              <WordReveal
                as="span"
                text="We design digital products"
                className="display-hero block text-[var(--ink)]"
                ariaHidden
              />
              <WordReveal
                as="span"
                text="that make complexity"
                className="display-hero block text-[var(--ink)]"
                stagger={0.06}
                ariaHidden
              />
              <WordReveal
                as="span"
                text="clear."
                className="display-hero accent-text block"
                stagger={0.08}
                ariaHidden
              />
            </h1>
            <p className="hero-fade mt-8 max-w-lg text-lg font-normal !leading-relaxed text-[var(--text-secondary)] opacity-0">
              Senior product design for companies building complex digital
              experiences — SaaS, B2B and enterprise software — with web and
              brand capability supporting the whole product.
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

          {/* signature demonstration — the same idea, visibly made clear */}
          <div className="hero-fade lg:col-span-5 opacity-0">
            <div className="rounded-2xl border border-[var(--border)] bg-white p-5 shadow-[0_1px_0_rgba(17,17,17,0.04)] md:p-7">
              <ComplexityDemo />
              <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                The same idea — <span className="text-[var(--brand)]">made clear</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
