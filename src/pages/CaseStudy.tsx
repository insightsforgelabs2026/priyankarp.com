import { useEffect } from 'react'
import { Link, useParams, Navigate } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import { Fade } from '@/components/anim'
import { getProject, projects, type Project, type StorySection } from '@/data/projects'

/** Numbered section label — the storytelling spine shared by both case studies. */
function SectionHead({ n, label, dark = false }: { n: string; label: string; dark?: boolean }) {
  return (
    <p className={`eyebrow ${dark ? 'text-[var(--on-dark-faint)]' : 'text-[var(--paper-faint)]'}`}>
      {n} — {label}
    </p>
  )
}

function ContextSection({ project, s }: { project: Project; s: Extract<StorySection, { kind: 'context' }> }) {
  return (
    <section id={`s-${s.n}`} className="scroll-mt-28 bg-[var(--bg-secondary)] px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 md:grid-cols-12">
        <Fade className="md:col-span-4">
          <SectionHead n={s.n} label={s.label} />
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
                    className="rounded-full border border-[var(--line)] bg-white px-3 py-1 text-[11px] font-medium text-[var(--paper-dim)]"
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

function StoryBlock({ project, s }: { project: Project; s: StorySection }) {
  switch (s.kind) {
    case 'context':
      return <ContextSection project={project} s={s} />

    case 'statement':
      return (
        <section id={`s-${s.n}`} className="scroll-mt-28 bg-white px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Fade>
              <SectionHead n={s.n} label={s.label} />
              <p className="mt-8 max-w-4xl text-2xl font-medium !leading-relaxed text-[var(--ink)] md:text-[2rem] md:!leading-[1.5]">
                {s.text}
              </p>
            </Fade>
          </div>
        </section>
      )

    case 'text':
      return (
        <section id={`s-${s.n}`} className="scroll-mt-28 bg-white px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Fade>
              <SectionHead n={s.n} label={s.label} />
              <h2 className="mt-6 max-w-3xl text-3xl font-bold !leading-[1.12] tracking-[-0.01em] text-[var(--ink)] md:text-5xl">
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
          className={`scroll-mt-28 px-5 py-20 md:px-10 md:py-28 ${
            dark ? 'bg-[var(--bg-inverse)] text-[var(--on-dark)]' : 'bg-white'
          }`}
        >
          <div className="mx-auto max-w-6xl">
            <Fade>
              <SectionHead n={s.n} label={s.label} dark={dark} />
              <h2
                className={`mt-6 max-w-3xl text-3xl font-bold !leading-[1.12] tracking-[-0.01em] md:text-5xl ${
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
              className={`mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border md:grid-cols-3 ${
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
        <section id={`s-${s.n}`} className="scroll-mt-28 bg-[var(--bg-secondary)] px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Fade>
              <SectionHead n={s.n} label={s.label} />
              <h2 className="mt-6 max-w-3xl text-3xl font-bold !leading-[1.12] tracking-[-0.01em] text-[var(--ink)] md:text-5xl">
                {s.title}
              </h2>
              <p className="mt-5 max-w-2xl text-base font-normal !leading-relaxed text-[var(--paper-dim)]">
                {s.intro}
              </p>
            </Fade>
            <div className="mt-12 space-y-6">
              {project.approach.map((a, i) => (
                <Fade key={a.title} delay={i * 0.06}>
                  <div className="grid grid-cols-1 gap-6 rounded-2xl border border-[var(--line)] bg-white p-7 md:grid-cols-12 md:p-10">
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
        <section id={`s-${s.n}`} className="scroll-mt-28 bg-white px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Fade>
              <SectionHead n={s.n} label={s.label} />
              <figure className="mt-8">
                <div className={`${project.theme.card} overflow-hidden rounded-2xl p-3 md:p-5`}>
                  <img
                    src={`/work/${project.shots[s.shot]}.png`}
                    alt={s.alt}
                    className="w-full rounded-xl"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-4 max-w-2xl text-sm font-normal !leading-relaxed text-[var(--paper-dim)]">
                  {s.caption}
                </figcaption>
              </figure>
            </Fade>
          </div>
        </section>
      )

    case 'outcomes':
      return (
        <section id={`s-${s.n}`} className="scroll-mt-28 bg-[var(--bg-secondary)] px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Fade>
              <SectionHead n={s.n} label={s.label} />
              <h2 className="mt-6 max-w-3xl text-3xl font-bold !leading-[1.12] tracking-[-0.01em] text-[var(--ink)] md:text-5xl">
                What the design <span className="accent-text">holds itself to.</span>
              </h2>
            </Fade>
            <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-3">
              {project.outcomes.map((o, i) => (
                <Fade key={o.label} delay={i * 0.08} className="bg-white">
                  <div className="flex h-full flex-col items-center gap-3 px-6 py-12 text-center">
                    <span className="accent-text text-5xl font-extrabold !leading-none md:text-6xl">
                      {o.value}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--paper-dim)]">
                      {o.label}
                    </span>
                  </div>
                </Fade>
              ))}
            </div>
            <Fade delay={0.15}>
              <p className="mt-8 text-center text-sm font-normal !leading-relaxed text-[var(--paper-faint)]">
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
        <section className="border-t border-[var(--line)] bg-white px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-10 md:flex-row md:items-center">
            <Fade>
              <p className="eyebrow text-[var(--paper-faint)]">{s.label}</p>
              <Link to={`/work/${next.slug}`} className="group mt-5 block">
                <span className="text-4xl font-bold tracking-[-0.015em] text-[var(--ink)] transition-colors group-hover:text-[var(--blue-ink)] md:text-6xl">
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
                Start a Project <span aria-hidden>→</span>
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
        className={`${project.theme.card} relative overflow-hidden px-5 pb-16 pt-20 md:px-10 md:pb-24 md:pt-28`}
      >
        <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_70%_80%_at_70%_20%,black_20%,transparent_75%)]" />
        <div className="relative mx-auto max-w-6xl">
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
            <h1 className={`mt-10 max-w-4xl text-5xl font-bold !leading-[1.05] tracking-[-0.015em] md:text-8xl ${project.theme.ink}`}>
              {project.name}
            </h1>
            <p className={`mt-6 max-w-2xl text-xl font-normal !leading-relaxed md:text-2xl ${project.theme.sub}`}>
              {project.result}
            </p>
            <div className="mt-10 flex flex-wrap gap-2">
              {project.scope.map((s) => (
                <span
                  key={s}
                  className={`rounded-full border px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] ${project.theme.chip}`}
                >
                  {s}
                </span>
              ))}
            </div>
          </Fade>
        </div>
      </section>

      {/* hero screenshot */}
      <section className={`${project.theme.card} px-5 pb-16 md:px-10 md:pb-20`}>
        <Fade className="mx-auto max-w-6xl">
          <img
            src={`/work/${project.shots[0]}.png`}
            alt={`${project.name} — ${project.tagline}`}
            className="w-full rounded-2xl border border-white/10 shadow-2xl"
            fetchPriority="high"
            loading="eager"
          />
        </Fade>
      </section>

      {/* story index — in-page navigation for long-form reading */}
      <nav aria-label="Case study sections" className="border-b border-[var(--line)] bg-white px-5 py-5 md:px-10">
        <ul className="mx-auto flex max-w-6xl flex-wrap gap-x-5 gap-y-2">
          {index.map((s) => (
            <li key={s.n}>
              <a
                href={`#s-${s.n}`}
                className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--paper-faint)] transition-colors hover:text-[var(--blue)]"
              >
                {s.n} {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* ── The story ────────────────────────────────────── */}
      {project.story.map((s, i) => (
        <StoryBlock key={`${s.kind}-${s.n}-${i}`} project={project} s={s} />
      ))}
    </Layout>
  )
}
