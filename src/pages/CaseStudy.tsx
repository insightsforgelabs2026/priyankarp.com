import { useEffect } from 'react'
import { Link, useParams, Navigate } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import { Fade } from '@/components/anim'
import { getProject, projects, type Project, type StorySection } from '@/data/projects'

/** Numbered section label — the storytelling spine shared by both case studies. */
function SectionHead({ n, label, spine, dark = false }: { n: string; label: string; spine?: string; dark?: boolean }) {
  return (
    <div>
      <div className="flex items-baseline gap-6">
        <span aria-hidden className={`sec-index text-7xl md:text-8xl ${dark ? 'sec-index-on-dark' : ''}`}>
          {n}
        </span>
        <p className={`rail-label ${dark ? 'rail-label-on-dark text-[var(--on-dark-faint)]' : ''}`}>{label}</p>
      </div>
      {spine && (
        <p className={`mt-4 text-[11px] font-bold uppercase tracking-[0.14em] ${dark ? 'text-[var(--lime)]' : 'text-[var(--brand)]'}`}>
          {spine}
        </p>
      )}
    </div>
  )
}

function ContextSection({ project, s }: { project: Project; s: Extract<StorySection, { kind: 'context' }> }) {
  return (
    <section id={`s-${s.n}`} className="scroll-mt-28 bg-[var(--bg-secondary)] px-5 py-16 md:px-12 md:py-24">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 md:grid-cols-12">
        <Fade className="md:col-span-4">
          <SectionHead n={s.n} label={s.label} spine={spineGroup(s)} />
          <dl className="mt-8 space-y-6">
            {[
              ['Client', project.name],
              ['Engagement', project.year],
              ['Role', project.role],
              ['Live site', project.url.replace('https://www.', '')],
            ].map(([k, v]) => (
              <div key={k} className="border-t border-[var(--line)] pt-4">
                <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--paper-faint)]">
                  {k}
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-[var(--ink)]">{v}</dd>
              </div>
            ))}
            <div className="border-t border-[var(--line)] pt-4">
              <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--paper-faint)]">
                Deliverables
              </dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {project.deliverables.map((d) => (
                  <span
                    key={d}
                    className="border border-[var(--line)] bg-white px-3 py-1 text-[11px] font-medium text-[var(--paper-dim)]"
                  >
                    {d}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </Fade>
        <Fade delay={0.1} className="md:col-span-7 md:col-start-6">
          <p className="text-2xl font-medium !leading-relaxed text-[var(--ink)] md:text-3xl">
            {project.overview}
          </p>
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="link-tertiary mt-8"
          >
            Visit live site <span aria-hidden>↗</span>
          </a>
        </Fade>
      </div>
    </section>
  )
}


/** The brief's 7-part spine. Every story section reports which of the seven
 * case-study movements it belongs to — the nav and section heads show it. */
const SPINE = ['Context', 'Challenge', 'Insight', 'Strategy', 'Design', 'System', 'Outcome'] as const

function spineGroup(s: StorySection): (typeof SPINE)[number] {
  switch (s.kind) {
    case 'context': return 'Context'
    case 'statement': return 'Challenge'
    case 'outcomes': return 'Outcome'
    case 'decisions': return 'Strategy'
    case 'image': return 'Design'
    case 'points': {
      const l = s.label.toLowerCase()
      if (l.includes('insight') || l.includes('understanding') || l.includes('discovery')) return 'Insight'
      if (l.includes('define')) return 'Strategy'
      return 'Insight'
    }
    case 'text': {
      const l = s.label.toLowerCase()
      if (l.includes('information architecture') || l.includes('explore')) return 'Strategy'
      if (l.includes('validation')) return 'System'
      return 'Design'
    }
    default: return 'Design'
  }
}

function StoryBlock({ project, s }: { project: Project; s: StorySection }) {
  switch (s.kind) {
    case 'context':
      return <ContextSection project={project} s={s} />

    case 'statement':
      return (
        <section id={`s-${s.n}`} className="scroll-mt-28 bg-white px-5 py-16 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1400px]">
            <Fade>
              <SectionHead n={s.n} label={s.label} spine={spineGroup(s)} />
              <p className="mt-8 max-w-4xl text-2xl font-medium !leading-relaxed text-[var(--ink)] md:text-[2rem] md:!leading-[1.5]">
                {s.text}
              </p>
            </Fade>
          </div>
        </section>
      )

    case 'text':
      return (
        <section id={`s-${s.n}`} className="scroll-mt-28 bg-white px-5 py-16 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1400px]">
            <Fade>
              <SectionHead n={s.n} label={s.label} spine={spineGroup(s)} />
              <h2 className="display-sec mt-10 max-w-3xl">
                {s.title}
              </h2>
            </Fade>
            <Fade delay={0.08}>
              <div className="mt-8 max-w-3xl space-y-6">
                {s.body.map((p, i) => (
                  <p key={i} className="text-base font-normal !leading-relaxed text-[var(--paper-dim)] md:text-lg">
                    {p}
                  </p>
                ))}
              </div>
            </Fade>
          </div>
        </section>
      )

    case 'points': {
      const dark = !!s.dark
      return (
        <section
          id={`s-${s.n}`}
          className={`scroll-mt-28 px-5 py-16 md:px-12 md:py-24 ${
            dark ? 'bg-[var(--bg-inverse)] text-[var(--on-dark)]' : 'bg-white'
          }`}
        >
          <div className="mx-auto max-w-[1400px]">
            <Fade>
              <SectionHead n={s.n} label={s.label} spine={spineGroup(s)} dark={dark} />
              <h2
                className={`display-sec mt-10 max-w-3xl ${
                  dark ? 'text-[var(--on-dark)]' : 'text-[var(--ink)]'
                }`}
              >
                {s.title}
              </h2>
              {s.intro && (
                <p
                  className={`mt-5 max-w-2xl text-base font-normal !leading-relaxed ${
                    dark ? 'text-[var(--on-dark-dim)]' : 'text-[var(--paper-dim)]'
                  }`}
                >
                  {s.intro}
                </p>
              )}
            </Fade>
            <div
              className={`mt-12 grid grid-cols-1 gap-px border ${s.items.length % 3 === 0 ? 'md:grid-cols-3' : 'md:grid-cols-2'} ${
                dark
                  ? 'border-[var(--on-dark-line)] bg-[var(--on-dark-line)]'
                  : 'border-[var(--line)] bg-[var(--line)]'
              }`}
            >
              {s.items.map((it, i) => (
                <Fade key={it.title} delay={i * 0.08} className={dark ? 'bg-[var(--bg-inverse)]' : 'bg-white'}>
                  <div className="h-full p-7 md:p-8">
                    <span className={`text-[12px] font-extrabold ${dark ? 'text-[var(--on-dark-faint)]' : 'text-[var(--paper-faint)]'}`}>
                      0{i + 1}
                    </span>
                    <h3 className={`mt-4 text-xl font-bold !leading-[1.3] ${dark ? 'text-[var(--on-dark)]' : 'text-[var(--ink)]'}`}>
                      {it.title}
                    </h3>
                    <p className={`mt-3 text-sm font-normal !leading-relaxed ${dark ? 'text-[var(--on-dark-dim)]' : 'text-[var(--paper-dim)]'}`}>
                      {it.desc}
                    </p>
                  </div>
                </Fade>
              ))}
            </div>
          </div>
        </section>
      )
    }

    case 'decisions':
      return (
        <section id={`s-${s.n}`} className="scroll-mt-28 bg-[var(--bg-secondary)] px-5 py-16 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1400px]">
            <Fade>
              <SectionHead n={s.n} label={s.label} spine={spineGroup(s)} />
              <h2 className="display-sec mt-10 max-w-3xl">
                {s.title}
              </h2>
              <p className="mt-5 max-w-2xl text-base font-normal !leading-relaxed text-[var(--paper-dim)]">
                {s.intro}
              </p>
            </Fade>
            <div className="mt-12 space-y-6">
              {project.approach.map((a, i) => (
                <Fade key={a.title} delay={i * 0.06}>
                  <div className="grid grid-cols-1 gap-6 border border-[var(--line)] bg-white p-7 md:grid-cols-12 md:p-10">
                    <div className="md:col-span-4">
                      <span className="text-[12px] font-extrabold text-[var(--paper-faint)]">
                        Decision 0{i + 1}
                      </span>
                      <h3 className="mt-3 text-2xl font-bold !leading-[1.25] tracking-[-0.01em] text-[var(--ink)]">
                        {a.title}
                      </h3>
                    </div>
                    <div className="md:col-span-8">
                      <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--paper-faint)]">
                        Reasoning &amp; design response
                      </p>
                      <p className="mt-3 text-base font-normal !leading-relaxed text-[var(--paper-dim)]">
                        {a.desc}
                      </p>
                    </div>
                  </div>
                </Fade>
              ))}
            </div>
          </div>
        </section>
      )

    case 'image':
      return (
        <section id={`s-${s.n}`} className="scroll-mt-28 bg-white px-5 py-16 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1400px]">
            <Fade>
              <SectionHead n={s.n} label={s.label} spine={spineGroup(s)} />
              <figure className="mt-8">
                <div className={`${project.theme.card} p-3 md:p-5`}>
                  <img
                    src={`/work/${project.shots[s.shot]}.png`}
                    alt={s.alt}
                    className="w-full"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-4 max-w-2xl text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
                  {s.caption}
                </figcaption>
              </figure>
              {s.notes && (
                <div className="mt-10 grid grid-cols-1 gap-px border border-[var(--line)] bg-[var(--line)] md:grid-cols-2">
                  {s.notes.map((note) => (
                    <div key={note.label} className="bg-white p-7 md:p-9">
                      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--brand)]">
                        {note.label}
                      </p>
                      <p className="mt-3 text-[15px] font-normal !leading-relaxed text-[var(--paper-dim)]">
                        {note.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </Fade>
          </div>
        </section>
      )

    case 'outcomes':
      return (
        <section id={`s-${s.n}`} className="scroll-mt-28 bg-[var(--brand)] px-5 py-16 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1400px]">
            <Fade>
              <p className="sec-index text-white/40" aria-hidden>{s.n}</p>
              <p className="rail-label mt-4 text-white/70">{s.label}</p>
              <h2 className="display-sec mt-10 max-w-3xl text-white">
                What the design holds itself to.
              </h2>
            </Fade>
            <div className="mt-12 grid grid-cols-1 gap-px border border-white/25 bg-white/25 sm:grid-cols-3">
              {project.outcomes.map((o, i) => (
                <Fade key={o.label} delay={i * 0.08} className="bg-[var(--brand)]">
                  <div className="flex h-full flex-col items-center gap-3 px-6 py-12 text-center">
                    <span className="text-6xl font-extrabold !leading-none text-white md:text-7xl">
                      {o.value}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/75">
                      {o.label}
                    </span>
                  </div>
                </Fade>
              ))}
            </div>
            <Fade delay={0.15}>
              <p className="mt-8 text-center text-sm font-normal !leading-relaxed text-white/70">
                These are the standards designed into the product — not invented
                metrics. Client names and direct references available on request,
                with the client’s permission.
              </p>
            </Fade>
          </div>
        </section>
      )

    case 'next': {
      const next = projects.find((p) => p.slug !== project.slug)!
      return (
        <section className="border-t border-[var(--line)] bg-white px-5 py-16 md:px-12 md:py-24">
          <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-10 md:flex-row md:items-center">
            <Fade>
              <p className="rail-label">{s.label}</p>
              <Link to={`/work/${next.slug}`} className="group mt-5 block">
                <span className="text-4xl font-bold tracking-[-0.015em] text-[var(--ink)] transition-colors group-hover:text-[var(--text-secondary)] md:text-6xl">
                  {next.name}{' '}
                  <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>
                </span>
                <span className="mt-3 block max-w-md text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
                  {next.result}
                </span>
              </Link>
            </Fade>
            <Fade delay={0.1}>
              <Link to="/contact" className="btn-pill shrink-0">
                Discuss your project <span aria-hidden>→</span>
              </Link>
            </Fade>
          </div>
        </section>
      )
    }
  }
}

export default function CaseStudy() {
  const { slug } = useParams()
  const project = slug ? getProject(slug) : undefined

  useEffect(() => {
    initLenis()
  }, [])

  if (!project) return <Navigate to="/work" replace />

  const index = project.story.filter((s) => s.kind !== 'next')

  return (
    <Layout>
      {/* ── Hero: client-branded header ─────────────────── */}
      <section
        className={`${project.theme.card} relative overflow-hidden px-5 pb-16 pt-20 md:px-12 md:pb-24 md:pt-28`}
      >
        <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_70%_80%_at_70%_20%,black_20%,transparent_75%)]" />
        <div className="relative mx-auto max-w-[1400px]">
          <Fade>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/work"
                className={`text-[12px] font-bold uppercase tracking-[0.1em] ${project.theme.sub} transition-opacity hover:opacity-70`}
              >
                ← All work
              </Link>
              <span className={`text-[12px] font-bold uppercase tracking-[0.1em] ${project.theme.accent}`}>
                {project.category}
              </span>
            </div>
            <h1 className={`display-page mt-10 max-w-5xl ${project.theme.ink}`}>
              {project.name}
            </h1>
            <p className={`mt-6 max-w-2xl text-xl font-normal !leading-relaxed md:text-2xl ${project.theme.sub}`}>
              {project.result}
            </p>
            <div className="mt-10 flex flex-wrap gap-2">
              {project.scope.map((s) => (
                <span
                  key={s}
                  className={`border px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] ${project.theme.chip}`}
                >
                  {s}
                </span>
              ))}
            </div>
          </Fade>
        </div>
      </section>

      {/* hero screenshot */}
      <section className={`${project.theme.card} px-5 pb-16 md:px-12 md:pb-20`}>
        <Fade className="mx-auto max-w-[1400px]">
          <img
            src={`/work/${project.shots[0]}.png`}
            alt={`${project.name} — ${project.tagline}`}
            className="w-full border border-white/10"
            fetchPriority="high"
            loading="eager"
          />
        </Fade>
      </section>

      {/* the seven movements — Context → Outcome, anchored into the story */}
      <nav aria-label="Case study sections" className="border-b border-[var(--line)] bg-white px-5 py-6 md:px-12">
        <ol className="mx-auto flex max-w-[1400px] flex-wrap gap-x-6 gap-y-2.5">
          {SPINE.map((g, gi) => {
            const first = index.find((s) => spineGroup(s) === g)
            return (
              <li key={g}>
                <a
                  href={first ? `#s-${first.n}` : undefined}
                  aria-disabled={!first}
                  className={`text-[11px] font-bold uppercase tracking-[0.1em] transition-colors ${
                    first
                      ? 'text-[var(--paper-dim)] hover:text-[var(--brand)]'
                      : 'cursor-default text-[var(--paper-faint)] opacity-50'
                  }`}
                >
                  <span className="mr-1.5 text-[var(--brand)]">0{gi + 1}</span>
                  {g}
                </a>
              </li>
            )
          })}
        </ol>
      </nav>

      {/* ── The story ────────────────────────────────────── */}
      {project.story.map((s, i) => (
        <StoryBlock key={`${s.kind}-${s.n}-${i}`} project={project} s={s} />
      ))}
    </Layout>
  )
}