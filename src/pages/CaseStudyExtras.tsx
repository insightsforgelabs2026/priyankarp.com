import { Reveal } from '@/components/Reveal'
import type { Project, StorySection } from '@/data/projects'

/**
 * Renders a project's story sections in order — the fifteen-part case-study
 * structure (01 Project Overview → 15 Reflection). Each section shows its
 * number and label; kinds map to editorial layouts (prose, statement, card
 * grid, numbered flow, framed screenshot with annotations, outcome stats).
 */

export function StoryBlocks({ project }: { project: Project }) {
  return (
    <>
      {project.story.map((s, i) => {
        switch (s.kind) {
          case 'next':
            return null
          case 'context':
          case 'text':
            return <TextSection key={s.n + s.label + i} s={s} surface={i % 2 === 1} />
          case 'statement':
            return <StatementSection key={s.n + s.label} s={s} />
          case 'points':
            return <PointsSection key={s.n + s.label} s={s} />
          case 'flow':
            return <FlowSection key={s.n + s.label} s={s} />
          case 'image':
            return <ImageSection key={s.n + s.label + s.shot} s={s} project={project} />
          case 'outcomes':
            return <OutcomesSection key={s.n + s.label} s={s} project={project} />
          default:
            return null
        }
      })}
    </>
  )
}

function SectionLabel({ n, label, dark }: { n: string; label: string; dark?: boolean }) {
  return (
    <Reveal>
      <p className={dark ? 's-label s-label-on-dark' : 's-label'}>
        {n} <span aria-hidden className="mx-1">—</span> {label}
      </p>
    </Reveal>
  )
}

function TextSection({ s, surface }: { s: Extract<StorySection, { kind: 'context' | 'text' }>; surface?: boolean }) {
  return (
    <section className={`px-5 py-14 md:px-10 md:py-20 ${surface ? 'bg-[var(--surface)]' : ''}`} aria-labelledby={`cs-${s.n}-${s.label.replace(/\s+/g, '-')}`}>
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionLabel n={s.n} label={s.label} />
        </div>
        <div className="md:col-span-8">
          <Reveal delay={80}>
            <h2 id={`cs-${s.n}-${s.label.replace(/\s+/g, '-')}`} className="t-sub max-w-2xl text-[var(--ink)]">{s.title}</h2>
            <div className="mt-5 max-w-2xl space-y-4">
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

function StatementSection({ s }: { s: Extract<StorySection, { kind: 'statement' }> }) {
  return (
    <section className="bg-[var(--surface)] px-5 py-14 md:px-10 md:py-20" aria-labelledby={`cs-${s.n}`}>
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionLabel n={s.n} label={s.label} />
        </div>
        <div className="md:col-span-8">
          <Reveal delay={80}>
            <h2 id={`cs-${s.n}`} className="t-sub max-w-3xl text-[var(--ink)]">{s.text}</h2>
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
      <div className="mx-auto max-w-[1360px]">
        <SectionLabel n={s.n} label={s.label} dark={dark} />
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

function FlowSection({ s }: { s: Extract<StorySection, { kind: 'flow' }> }) {
  return (
    <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby={`cs-${s.n}`}>
      <div className="mx-auto max-w-[1360px]">
        <SectionLabel n={s.n} label={s.label} />
        <Reveal delay={60}>
          <p className="t-sub mt-6 max-w-2xl text-[var(--ink)]">{s.title}</p>
          {s.intro && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">{s.intro}</p>
          )}
        </Reveal>
        <ol className="mt-10 border-t border-[var(--border)]">
          {s.steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 50} className="border-b border-[var(--border)]">
              <div className="grid grid-cols-1 gap-2 py-7 md:grid-cols-12 md:gap-8">
                <p className="t-meta text-[var(--brand)] md:col-span-2">
                  {String(i + 1).padStart(2, '0')} · {step.title}
                </p>
                <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)] md:col-span-10">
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
  const shot = project.shots[s.shot]
  return (
    <section className="bg-[var(--bg-dark)] px-5 py-14 text-[var(--on-dark)] md:px-10 md:py-20" aria-labelledby={`cs-img-${s.shot}`}>
      <div className="mx-auto max-w-[1360px]">
        <SectionLabel n={s.n} label={s.label} dark />
        <Reveal delay={60}>
          <figure className="mt-8">
            <div className="frame frame-dark">
              <img
                src={`/work/${shot}.webp`}
                alt={s.alt}
                width={project.slug === 'dawnpulse' ? 1920 : 2160}
                height={project.slug === 'dawnpulse' ? 1080 : 1350}
                loading="lazy"
              />
            </div>
            <figcaption id={`cs-img-${s.shot}`} className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--on-dark-dim)]">
              {s.caption}
            </figcaption>
          </figure>
        </Reveal>
        {s.notes && (
          <div className="mt-8 grid max-w-3xl grid-cols-1 gap-6 border-t border-[var(--on-dark-line)] pt-6 sm:grid-cols-2">
            {s.notes.map((note) => (
              <Reveal key={note.label} delay={100}>
                <p className="t-meta text-[var(--brand-on-dark)]">{note.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--on-dark-dim)]">{note.text}</p>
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
    <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby={`cs-${s.n}`}>
      <div className="mx-auto max-w-[1360px]">
        <SectionLabel n={s.n} label={s.label} />
        <ol className="mt-10 grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(240px,1fr))]">
          {project.outcomes.map((o, i) => (
            <Reveal as="li" key={o.label} delay={i * 70} className="bg-[var(--bg)] p-8 md:p-10">
              <h3 className="t-sec text-[var(--brand)]">{o.value}</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{o.label}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={120}>
          <p className="mt-6 max-w-2xl text-sm text-[var(--text-muted)]">
            These are delivery facts — what the product contains, not business results. The products are live and in use; measurable outcomes will be reported here when they are shared. What was validated with real users during the process is documented above.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
