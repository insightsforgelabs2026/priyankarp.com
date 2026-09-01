import { useId, useState } from 'react'
import { Fade } from '@/components/anim'

const chain = ['Strategy', 'UX', 'UI', 'Prototype', 'Build'] as const

/**
 * The studio's one signature interaction (Design → Build):
 * the delivery chain is a real segment control. Choosing a stage reveals how
 * that stage is expressed in the artifact itself — ending in the actual code
 * that renders the component you're looking at. Fully keyboard-operable,
 * static and readable without motion.
 */
const stages: Record<(typeof chain)[number], { note: string; code: string }> = {
  Strategy: {
    note: 'The chain exists to protect one outcome: what ships matches what was designed.',
    code: `goal: "What ships is what was designed"\nowner: one senior designer, end to end\nproof: this component — read on →`,
  },
  UX: {
    note: 'The interaction is a tab list: arrow keys move, Enter selects, everything is announced.',
    code: `<div role="tablist" aria-label="Design to build">\n  <button role="tab" aria-selected="true">UX</button>\n  …\n</div>`,
  },
  UI: {
    note: 'Five stages, one accent, no decoration. The selected state is the brand blue — action and emphasis only.',
    code: `.stage[aria-selected="true"] {\n  background: #1717E8;\n  color: #FFFFFF;\n}`,
  },
  Prototype: {
    note: 'You are using the prototype. This control is the working proof, not a picture of one.',
    code: `// tested the way it ships:\n// keyboard ✓  screen reader ✓  reduced motion ✓`,
  },
  Build: {
    note: 'The same hand that designed this built it. Nothing lost in translation.',
    code: `const [stage, setStage] = useState('Build')\n// Design → Build, in production —\n// the component you just used.`,
  },
}

export default function Differentiator() {
  const [stage, setStage] = useState<(typeof chain)[number]>('Build')
  const baseId = useId().replace(/:/g, '')

  const onKeyDown = (e: React.KeyboardEvent) => {
    const i = chain.indexOf(stage)
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      setStage(chain[(i + 1) % chain.length])
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      setStage(chain[(i - 1 + chain.length) % chain.length])
    } else if (e.key === 'Home') {
      e.preventDefault()
      setStage(chain[0])
    } else if (e.key === 'End') {
      e.preventDefault()
      setStage(chain[chain.length - 1])
    }
  }

  return (
    <section className="bg-[var(--lav)] px-5 py-24 text-[var(--ink)] md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Fade>
          <p className="eyebrow text-[var(--lav-dim)]">The differentiator</p>
          <h2 className="mt-5 max-w-3xl text-4xl font-bold !leading-[1.12] tracking-[-0.015em] md:text-6xl">
            Every decision made with the build in mind.
          </h2>
          <p className="mt-7 max-w-2xl text-base font-normal !leading-relaxed text-[var(--lav-dim)] md:text-lg">
            Most designers hand off and hope. This practice spans UX, visual
            design and front-end development — so spacing, states and edge
            cases survive the journey to production intact. What ships is what
            was designed.
          </p>
        </Fade>

        <Fade delay={0.12}>
          {/* the signature interaction */}
          <div className="mt-14">
            <div
              role="tablist"
              aria-label="Design to build — how each stage ships"
              onKeyDown={onKeyDown}
              className="flex flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-0"
            >
              {chain.map((c, i) => {
                const selected = stage === c
                return (
                  <div key={c} className="flex flex-1 items-center gap-3 sm:gap-0">
                    <button
                      role="tab"
                      id={`${baseId}-tab-${c}`}
                      aria-selected={selected}
                      aria-controls={`${baseId}-panel`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setStage(c)}
                      className={`flex flex-1 items-center justify-center rounded-xl border px-4 py-5 text-sm font-bold tracking-wide transition-colors ${
                        selected
                          ? 'border-[var(--blue)] bg-[var(--blue)] text-white'
                          : 'border-[var(--light-line)] bg-white/70 text-[var(--ink)] hover:border-[var(--blue-ink)]'
                      }`}
                    >
                      {c}
                    </button>
                    {i < chain.length - 1 && (
                      <span className="hidden px-2 text-[var(--lav-dim)] sm:block" aria-hidden>
                        →
                      </span>
                    )}
                  </div>
                )
              })}
            </div>

            <div
              role="tabpanel"
              id={`${baseId}-panel`}
              aria-labelledby={`${baseId}-tab-${stage}`}
              className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--light-line)] bg-[var(--light-line)] md:grid-cols-2"
            >
              <div className="bg-white p-7">
                <p className="eyebrow text-[var(--lav-dim)]">{stage} — how it shows up</p>
                <p className="mt-4 max-w-md text-base font-normal !leading-relaxed text-[var(--ink)]">
                  {stages[stage].note}
                </p>
              </div>
              <div className="bg-[var(--bg-inverse)] p-7">
                <p className="eyebrow text-[var(--on-dark-faint)]">In the artifact</p>
                <pre className="mt-4 overflow-x-auto text-[13px] font-medium !leading-relaxed text-[var(--on-dark)]">
                  <code>{stages[stage].code}</code>
                </pre>
              </div>
            </div>
          </div>
        </Fade>
      </div>
    </section>
  )
}
