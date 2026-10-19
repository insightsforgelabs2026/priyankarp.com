import { Link, Navigate, useParams } from 'react-router'
import Layout from '@/sections/Layout'
import { getProject, projects, type Project } from '@/data/projects'
import { Reveal } from '@/components/Reveal'
import { BookCall } from '@/components/BookCall'
import Motif from '@/components/Motif'
import MeshBackground from '@/components/MeshBackground'

/** Small placeholder slot — content the owner still has to supply. */
function Replace({ label }: { label: string }) {
  return (
    <p className="t-meta border border-dashed border-[var(--border-strong)] px-4 py-3 text-[var(--text-muted)]">
      [[REPLACE: {label}]]
    </p>
  )
}

/**
 * Case study — conversion order: result → problem → constraints →
 * decisions → after → outcome → handoff → quote → CTA.
 * Only genuine project content; gaps are marked, never invented.
 */
export default function CaseStudy() {
  const { slug } = useParams()
  const project = slug ? getProject(slug) : undefined
  if (!project) return <Navigate to="/work" replace />
  const idx = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(idx + 1) % projects.length]

  return (
    <Layout>
      {/* 1 — RESULT HEADLINE */}
      <section className="relative px-5 text-[var(--on-dark)] md:px-10">
        <MeshBackground />
        <div className="relative mx-auto max-w-[1440px] pb-12 pt-16 md:pb-16 md:pt-24">
          <Reveal>
            <nav className="t-meta text-[var(--on-dark-dim)]" aria-label="Breadcrumb">
              <ol className="flex items-center">
                <li><Link to="/work" className="u-link text-[var(--brand-on-dark)]">Work</Link></li>
                <li aria-hidden><span className="mx-2">/</span></li>
                <li aria-current="page">{project.name}</li>
              </ol>
            </nav>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="t-page mt-5 max-w-3xl">{project.name}</h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="t-sub mt-4 max-w-2xl text-[var(--brand-on-dark)]">{project.result}.</p>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-6 max-w-2xl text-base text-[var(--on-dark-dim)]">{project.overview}</p>
          </Reveal>
          <Reveal delay={200}>
            <Motif onDark className="mt-10" />
          </Reveal>
          <Reveal delay={220}>
            <dl className="mt-8 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-5 border-t border-[var(--on-dark-line)] pt-6 text-[13px] sm:grid-cols-4">
              <div>
                <dt className="font-semibold text-[var(--on-dark-dim)]">Role</dt>
                <dd className="mt-1 text-[var(--on-dark)]">{project.role}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--on-dark-dim)]">Year</dt>
                <dd className="mt-1 text-[var(--on-dark)]">{project.year}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--on-dark-dim)]">Scope</dt>
                <dd className="mt-1 text-[var(--on-dark)]">{project.scope.join(', ')}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--on-dark-dim)]">Live</dt>
                <dd className="mt-1">
                  <a href={project.url} target="_blank" rel="noreferrer" className="u-link font-semibold text-[var(--brand-on-dark)]">
                    Visit site ↗
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* 2 — THE PROBLEM */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="cs-problem">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <h2 id="cs-problem" className="s-label">The problem</h2>
            </Reveal>
          </div>
          <div className="md:col-span-8">
            <Reveal delay={80}>
              <p className="t-sub max-w-2xl text-[var(--ink)]">{project.challenge}</p>
            </Reveal>
            <Reveal delay={120}>
              <div className="mt-8 max-w-2xl">
                <Replace label="before screenshot" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3 — CONSTRAINTS */}
      <section className="bg-[var(--surface)] px-5 py-14 md:px-10 md:py-20" aria-labelledby="cs-constraints">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <h2 id="cs-constraints" className="s-label">Constraints</h2>
            </Reveal>
          </div>
          <div className="md:col-span-8">
            <Reveal delay={80}>
              <div className="max-w-2xl">
                <Replace label="constraints — users, data complexity, timeline" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4 — KEY DESIGN DECISIONS */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="cs-decisions">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <h2 id="cs-decisions" className="s-label">Key design decisions</h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-3">
            {project.approach.map((a, i) => (
              <Reveal key={a.title} delay={i * 70} className="bg-[var(--bg)] p-8 md:p-10">
                <h3 className="mt-4 text-lg font-semibold tracking-[-0.01em] text-[var(--ink)]">{a.title}</h3>
                <p className="mt-3 text-[15px] text-[var(--text-secondary)]">{a.desc}</p>
              </Reveal>
            ))}
          </div>
          {/* mid-page CTA */}
          <Reveal delay={120}>
            <div className="mt-12 flex flex-wrap items-center gap-6">
              <p className="text-[15px] font-semibold text-[var(--ink)]">Have a similar problem?</p>
              <BookCall source={`case-${project.slug}-mid`} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5 — AFTER */}
      <AfterBlock project={project} />

      {/* 6 — MEASURABLE OUTCOME */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="cs-outcome">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <h2 id="cs-outcome" className="s-label">Measurable outcome</h2>
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-8 max-w-2xl">
              <Replace label="measurable outcome — task time, completion rate, activation, tickets, etc." />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7 — ENGINEERING HANDOFF */}
      <section className="bg-[var(--surface)] px-5 py-14 md:px-10 md:py-20" aria-labelledby="cs-handoff">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <h2 id="cs-handoff" className="s-label">Engineering handoff</h2>
            </Reveal>
          </div>
          <div className="md:col-span-8">
            <Reveal delay={80}>
              <p className="max-w-2xl text-base text-[var(--text-secondary)]">
                Delivered: {project.deliverables.join(', ')}.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <div className="mt-6 max-w-2xl">
                <Replace label="handoff detail — design system, component library, shipped frontend" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8 — CLIENT QUOTE */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="cs-quote">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <h2 id="cs-quote" className="s-label">Client quote</h2>
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-8 max-w-2xl">
              <Replace label="client quote" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Next project */}
      <section className="border-t border-[var(--border)] px-5 py-14 md:px-10 md:py-20" aria-labelledby="cs-next">
        <Reveal className="mx-auto max-w-[1440px]">
          <h2 id="cs-next" className="t-meta text-[var(--text-muted)]">Next case study</h2>
          <Link to={`/work/${next.slug}`} className="group mt-4 block">
            <h3 className="t-sec text-[var(--ink)] transition-colors group-hover:text-[var(--brand)]">{next.name}</h3>
            <p className="mt-2 text-[15px] text-[var(--text-secondary)]">{next.result}.</p>
          </Link>
        </Reveal>
      </section>

      {/* 9 — CTA */}
      <section className="bg-[var(--bg-dark)] px-5 py-14 text-[var(--on-dark)] md:px-10 md:py-20" aria-labelledby="cs-cta">
        <Reveal className="mx-auto flex max-w-[1440px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 id="cs-cta" className="t-sec">Have a similar problem?</h2>
            <p className="mt-4 text-[15px] text-[var(--on-dark-dim)]">
              Tell me what’s stuck. You’ll get an honest read on whether I can help — I reply within 24 hours.
            </p>
          </div>
          <BookCall source={`case-${project.slug}-final`} className="btn shrink-0" />
        </Reveal>
      </section>
    </Layout>
  )
}

function AfterBlock({ project }: { project: Project }) {
  const captions: Record<string, string> = {
    [project.shots[1]]:
      project.slug === 'dawnpulse'
        ? 'The briefing is the interface: one plain-English read of the day, designed to be finished in sixty seconds.'
        : 'The system is the design: Diagnose → Automate → Manage → Deliver, visible on every page.',
    [project.shots[2]]:
      project.slug === 'dawnpulse'
        ? 'The Data Health Score grades data reliability layer by layer — unrated layers are shown, never guessed.'
        : 'Course cards, stage navigation and curriculum templates shipped as one component library.',
  }
  return (
    <section className="bg-[var(--bg-dark)] px-5 py-14 text-[var(--on-dark)] md:px-10 md:py-20" aria-labelledby="cs-after">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <h2 id="cs-after" className="s-label s-label-on-dark">After</h2>
        </Reveal>
        <div className="mt-10 space-y-12 md:space-y-16">
          {project.shots.slice(1).map((s, i) => (
            <Reveal key={s} delay={i * 80}>
              <figure>
                <div className="frame frame-dark">
                  <img
                    src={`/work/${s}.png`}
                    alt={`${project.name} — product detail ${i + 1}`}
                    width={project.slug === 'dawnpulse' ? 1920 : 2160}
                    height={project.slug === 'dawnpulse' ? 1080 : 1350}
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--on-dark-dim)]">
                  {captions[s]}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
