import { Fragment } from 'react'
import { Reveal } from '@/components/Reveal'
import type { Project, StorySection } from '@/data/projects'

/**
 * Renders a project's story sections in order, grouped into seven chapters:
 * 1 Project context, 2 The challenge, 3 Research and insights,
 * 4 Product strategy, 5 UX and interaction design, 6 UI system and delivery,
 * 7 Outcome and reflection. Each section shows its number and label; kinds
 * map to editorial layouts (prose, statement, card grid, numbered flow,
 * framed screenshot with annotations, outcome stats).
 */

/** The seven chapters, by the fifteen-part section numbers both projects share. */
const CHAPTERS: { n: string; title: string; sections: string[] }[] = [
  { n: 'Chapter 01', title: 'Project context', sections: ['01', '02'] },
  { n: 'Chapter 02', title: 'The challenge', sections: ['03', '04'] },
  { n: 'Chapter 03', title: 'Research and insights', sections: ['05', '06'] },
  { n: 'Chapter 04', title: 'Product strategy', sections: ['07', '08'] },
  { n: 'Chapter 05', title: 'UX and interaction design', sections: ['09', '10', '12'] },
  { n: 'Chapter 06', title: 'UI system and delivery', sections: ['11', '13'] },
  { n: 'Chapter 07', title: 'Outcome and reflection', sections: ['14', '15'] },
]

export function StoryBlocks({ project }: { project: Project }) {
  let currentChapter = -1
  return (
    <>
      {project.story.map((s, i) => {
        if (s.kind === 'next') return null
        const ch = CHAPTERS.findIndex((c) => c.sections.includes(s.n))
        let heading = null
        if (ch > currentChapter && ch >= 0) {
          currentChapter = ch
          heading = <ChapterHeading key={`chapter-${ch}`} c={CHAPTERS[ch]} editorial={project.caseTheme.masthead === 'light'} />
        }
        let body = null
        switch (s.kind) {
          case 'context':
          case 'text':
            body = <TextSection s={s} project={project} surface={i % 2 === 1} />
            break
          case 'statement':
            body = <StatementSection s={s} project={project} />
            break
          case 'points':
            body = <PointsSection s={s} />
            break
          case 'flow':
            body = <FlowSection s={s} />
            break
          case 'image':
            body = <ImageSection s={s} project={project} />
            break
          case 'outcomes':
            body = <OutcomesSection s={s} project={project} />
            break
          default:
            return heading
        }
        return (
          <Fragment key={s.n + s.label + i}>
            {heading}
            {body}
          </Fragment>
        )
      })}
    </>
  )
}

function ChapterHeading({ c, editorial }: { c: (typeof CHAPTERS)[number]; editorial?: boolean }) {
  if (editorial) {
    /* Own-venture chapter: book-like, centred over a single hairline */
    return (
      <div className="border-t border-[var(--border)] px-5 pt-12 md:px-10 md:pt-16">
        <Reveal className="mx-auto max-w-[1360px] text-center">
          <p className="t-meta text-[var(--brand-text)]">{c.n}</p>
          <h2 className="t-sec mx-auto mt-3 max-w-2xl text-[var(--ink)]">{c.title}</h2>
        </Reveal>
      </div>
    )
  }
  return (
    <div className="border-t border-[var(--border)] px-5 pt-10 md:px-10 md:pt-14">
      <Reveal className="mx-auto max-w-[1360px]">
        <p className="t-meta text-[var(--brand-text)]">{c.n}</p>
        <h2 className="t-sec mt-2 text-[var(--ink)]">{c.title}</h2>
      </Reveal>
    </div>
  )
}

function SectionLabel({ n, label, dark }: { n: string; label: string; dark?: boolean }) {
  return (
    <p
      className={`text-[12px] font-semibold uppercase tracking-[0.08em] ${
        dark ? 'text-[var(--brand-on-dark)]' : 'text-[var(--brand-text)]'
      }`}
    >
      {n}. {label}
    </p>
  )
}

function TextSection({ s, project, surface }: { s: Extract<StorySection, { kind: 'context' | 'text' }>; project: Project; surface?: boolean }) {
  const measure = project.caseTheme.measure
  return (
    <section className={`px-5 py-14 md:px-10 md:py-20 ${surface ? 'bg-[var(--surface)]' : ''}`} aria-label={s.label}>
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionLabel n={s.n} label={s.label} />
        </div>
        <div className="md:col-span-8">
          <Reveal delay={80}>
            <h2 id={`cs-${s.n}-${s.label.replace(/\s+/g, '-')}`} className={`t-sub ${measure} text-[var(--ink)]`}>{s.title}</h2>
            <div className={`mt-5 ${measure} space-y-4`}>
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

function StatementSection({ s, project }: { s: Extract<StorySection, { kind: 'statement' }>; project: Project }) {
  return (
    <section className="bg-[var(--surface)] px-5 py-14 md:px-10 md:py-20" aria-label={s.label}>
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionLabel n={s.n} label={s.label} />
        </div>
        <div className="md:col-span-8">
          <Reveal delay={80}>
            <h2 id={`cs-${s.n}`} className={`t-sec ${project.caseTheme.statementMeasure} text-[var(--ink)]`}>{s.text}</h2>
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
      aria-label={s.label}
    >
      <div className="mx-auto max-w-[1360px]">
        <SectionLabel n={s.n} label={s.label} dark={dark} />
        <Reveal delay={60}>
          <h2 id={`cs-${s.n}`} className={`t-sub mt-6 max-w-2xl ${dark ? 'text-[var(--on-dark)]' : 'text-[var(--ink)]'}`}>{s.title}</h2>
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

function FlowSection({ s }: { s: Extract<StorySection, { kind: 'flow' }> }) {
  return (
    <section className="px-5 py-14 md:px-10 md:py-20" aria-label={s.label}>
      <div className="mx-auto max-w-[1360px]">
        <SectionLabel n={s.n} label={s.label} />
        <Reveal delay={60}>
          <h2 id={`cs-${s.n}`} className="t-sub mt-6 max-w-2xl text-[var(--ink)]">{s.title}</h2>
          {s.intro && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">{s.intro}</p>
          )}
        </Reveal>
        <ol className="mt-10 border-t border-[var(--border)]">
          {s.steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 50} className="border-b border-[var(--border)]">
              <div className="grid grid-cols-1 gap-2 py-7 md:grid-cols-12 md:gap-8">
                <h3 className="text-base font-semibold tracking-[-0.01em] text-[var(--ink)] md:col-span-4">
                  <span className="t-meta mr-3 text-[var(--brand-text)]">{String(i + 1).padStart(2, '0')}.</span>
                  {step.title}
                </h3>
                <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)] md:col-span-8">
                  {step.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function ImageSection({ s, project }: { s: Extract<StorySection, { kind: 'image' }>; project: Project }) {
  const theme = project.caseTheme
  const dark = theme.plateDark
  const shot = project.shots[s.shot]
  return (
    <section
      className={`px-5 py-14 md:px-10 md:py-20 ${theme.plate} ${dark ? 'text-[var(--on-dark)]' : ''}`}
      aria-label={s.label}
    >
      <div className="mx-auto max-w-[1360px]">
        <SectionLabel n={s.n} label={s.label} dark={dark} />
        <Reveal delay={60}>
          <figure className="mt-8">
            <div className="shot shot-hover">
              <img
                src={`/work/${shot}.webp`}
                alt={s.alt}
                width={project.slug === 'dawnpulse' ? 1920 : 2160}
                height={project.slug === 'dawnpulse' ? 1080 : 1350}
                loading="lazy"
              />
            </div>
            <figcaption className={`mt-4 max-w-2xl text-sm leading-relaxed ${dark ? 'text-[var(--on-dark-dim)]' : 'text-[var(--text-secondary)]'}`}>
              {s.caption}
            </figcaption>
          </figure>
        </Reveal>
        {s.notes && (
          <div
            className={`mt-8 grid max-w-3xl grid-cols-1 gap-6 border-t pt-6 sm:grid-cols-2 ${
              dark ? 'border-[var(--on-dark-line)]' : 'border-[var(--border)]'
            }`}
          >
            {s.notes.map((note) => (
              <Reveal key={note.label} delay={100}>
                <p className={`t-meta ${dark ? 'text-[var(--brand-on-dark)]' : 'text-[var(--brand-text)]'}`}>{note.label}</p>
                <p className={`mt-2 text-sm leading-relaxed ${dark ? 'text-[var(--on-dark-dim)]' : 'text-[var(--text-secondary)]'}`}>{note.text}</p>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function OutcomesSection({ s, project }: { s: Extract<StorySection, { kind: 'outcomes' }>; project: Project }) {
  return (
    <section className="px-5 py-14 md:px-10 md:py-20" aria-label={s.label}>
      <div className="mx-auto max-w-[1360px]">
        <h2 className="t-sec text-[var(--ink)]">{s.label}</h2>
        <ol className="mt-10 grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(240px,1fr))]">
          {project.outcomes.map((o, i) => (
            <Reveal as="li" key={o.label} delay={i * 70} className="bg-[var(--bg)] p-8 md:p-10">
              <h3 className="t-sec text-[var(--brand-text)]">{o.value}</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{o.label}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={120}>
          <p className="mt-6 max-w-2xl text-sm text-[var(--text-muted)]">
            These are delivery facts: what the product contains, not business results. The products are live and in use; measurable outcomes will be reported here when they are shared. What was validated with real users during the process is documented above.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
