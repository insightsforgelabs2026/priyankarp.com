import { Reveal } from '@/components/Reveal'
import type { Project, StorySection } from '@/data/projects'

/**
 * Story sections from the project's story data that the page's main blocks
 * don't already cover: Key insights, Validation, Reflection (and any other
 * text/points sections not in the covered set). Rendered in the current
 * design system — s-label, t-sub, tokens, Reveal.
 */

/** labels already rendered by the page's main blocks — never duplicate */
const COVERED = new Set([
  'Context',
  'The challenge',
  'Understanding the problem',
  'Understanding the experience',
  'Discovery',
  'Define',
  'Key design decisions',
  'Final experience',
  'Final product',
  'Responsive experience',
  'Outcome',
  'Next case study',
])

/** kinds that duplicate the main blocks structurally */
const SKIP_KINDS = new Set(['context', 'statement', 'decisions', 'image', 'outcomes', 'next'])

export function StoryExtras({ project }: { project: Project }) {
  const extras = project.story.filter(
    (s) => !SKIP_KINDS.has(s.kind) && !COVERED.has(s.label),
  ) as Extract<StorySection, { kind: 'text' | 'points' }>[]
  if (extras.length === 0) return null
  return (
    <>
      {extras.map((s) =>
        s.kind === 'points' ? (
          <PointsSection key={s.n + s.label} s={s} />
        ) : (
          <TextSection key={s.n + s.label} s={s} />
        ),
      )}
    </>
  )
}

function TextSection({ s }: { s: Extract<StorySection, { kind: 'text' }> }) {
  return (
    <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby={`cs-${s.n}`}>
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <Reveal>
            <p className="s-label">{s.label}</p>
          </Reveal>
        </div>
        <div className="md:col-span-8">
          <Reveal delay={80}>
            <h2 id={`cs-${s.n}`} className="t-sub max-w-2xl text-[var(--ink)]">{s.title}</h2>
            <div className="mt-4 max-w-2xl space-y-4">
              {s.body.map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-[var(--text-secondary)]">{p}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function PointsSection({ s }: { s: Extract<StorySection, { kind: 'points' }> }) {
  const dark = !!s.dark
  return (
    <section
      className={`px-5 py-14 md:px-10 md:py-20 ${dark ? 'bg-[var(--bg-dark)] text-[var(--on-dark)]' : ''}`}
      aria-labelledby={`cs-${s.n}`}
    >
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <h2 id={`cs-${s.n}`} className={dark ? 's-label s-label-on-dark' : 's-label'}>{s.label}</h2>
        </Reveal>
        <Reveal delay={60}>
          <p className={`t-sub mt-6 max-w-2xl ${dark ? 'text-[var(--on-dark)]' : 'text-[var(--ink)]'}`}>{s.title}</p>
          {s.intro && (
            <p className={`mt-4 max-w-2xl text-base leading-relaxed ${dark ? 'text-[var(--on-dark-dim)]' : 'text-[var(--text-secondary)]'}`}>
              {s.intro}
            </p>
          )}
        </Reveal>
        <div
          className={`mt-10 grid grid-cols-1 gap-px border md:grid-cols-3 ${
            dark ? 'border-[var(--on-dark-line)] bg-[var(--on-dark-line)]' : 'border-[var(--border)] bg-[var(--border)]'
          }`}
        >
          {s.items.map((it, i) => (
            <Reveal key={it.title} delay={i * 70} className={dark ? 'bg-[var(--bg-dark)]' : 'bg-[var(--bg)]'}>
              <div className="h-full p-8 md:p-10">
                <h3 className={`text-lg font-semibold tracking-[-0.01em] ${dark ? 'text-[var(--on-dark)]' : 'text-[var(--ink)]'}`}>
                  {it.title}
                </h3>
                <p className={`mt-3 text-[15px] leading-relaxed ${dark ? 'text-[var(--on-dark-dim)]' : 'text-[var(--text-secondary)]'}`}>
                  {it.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
