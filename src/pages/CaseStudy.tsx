import { Link, Navigate, useParams } from 'react-router'
import Layout from '@/sections/Layout'
import FinalCta from '@/sections/home/FinalCta'
import { getProject, projects, type Project } from '@/data/projects'
import { Reveal } from '@/components/Reveal'
import Motif from '@/components/Motif'

/**
 * Case study — an editorial product story, not a UX-process template.
 * Context → Problem → Key decisions → Product → Evidence.
 */
export default function CaseStudy() {
  const { slug } = useParams()
  const project = slug ? getProject(slug) : undefined
  if (!project) return <Navigate to="/work" replace />
  const idx = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(idx + 1) % projects.length]

  return (
    <Layout>
      {/* Masthead */}
      <section className="border-b border-[var(--border)] px-5 md:px-10">
        <div className="mx-auto max-w-[1440px] pb-12 pt-16 md:pb-16 md:pt-24">
          <Reveal>
            <nav className="t-meta text-[var(--text-muted)]" aria-label="Breadcrumb">
              <ol className="flex items-center">
                <li><Link to="/work" className="u-link text-[var(--brand)]">Work</Link></li>
                <li aria-hidden><span className="mx-2">/</span></li>
                <li aria-current="page">{project.category}</li>
              </ol>
            </nav>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="t-page mt-5 max-w-3xl text-[var(--ink)]">{project.name}</h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lede mt-6 max-w-2xl text-[var(--text-secondary)]">{project.overview}</p>
          </Reveal>
          <Reveal delay={200}>
            <Motif className="mt-10" />
          </Reveal>
          <Reveal delay={220}>
            <dl className="mt-10 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-5 border-t border-[var(--border)] pt-6 text-[13px] sm:grid-cols-4">
              <div>
                <dt className="font-bold text-[var(--text-muted)]">Role</dt>
                <dd className="mt-1 text-[var(--ink)]">{project.role}</dd>
              </div>
              <div>
                <dt className="font-bold text-[var(--text-muted)]">Year</dt>
                <dd className="mt-1 text-[var(--ink)]">{project.year}</dd>
              </div>
              <div>
                <dt className="font-bold text-[var(--text-muted)]">Scope</dt>
                <dd className="mt-1 text-[var(--ink)]">{project.scope.join(', ')}</dd>
              </div>
              <div>
                <dt className="font-bold text-[var(--text-muted)]">Live</dt>
                <dd className="mt-1">
                  <a href={project.url} target="_blank" rel="noreferrer" className="u-link font-bold text-[var(--brand)]">
                    Visit site ↗
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      <ContextBlock project={project} />
      <ProblemBlock project={project} />
      <DecisionsBlock project={project} />
      <ProductBlock project={project} />
      <EvidenceBlock project={project} />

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
      <FinalCta />
    </Layout>
  )
}

function ContextBlock({ project }: { project: Project }) {
  return (
    <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="cs-context">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <Reveal>
            <p className="s-label"><span className="n">01</span> Context</p>
          </Reveal>
        </div>
        <div className="md:col-span-8">
          <Reveal delay={80}>
            <h2 id="cs-context" className="t-sub max-w-2xl text-[var(--ink)]">{project.tagline}.</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
              Deliverables: {project.deliverables.join(', ')}.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ProblemBlock({ project }: { project: Project }) {
  return (
    <section className="bg-[var(--surface)] px-5 py-14 md:px-10 md:py-20" aria-labelledby="cs-problem">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <Reveal>
            <p className="s-label"><span className="n">02</span> Problem</p>
          </Reveal>
        </div>
        <div className="md:col-span-8">
          <Reveal delay={80}>
            <h2 id="cs-problem" className="t-sub max-w-2xl text-[var(--ink)]">{project.challenge}</h2>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function DecisionsBlock({ project }: { project: Project }) {
  return (
    <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="cs-decisions">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <h2 id="cs-decisions" className="s-label"><span className="n">03</span> Key decisions</h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-3">
          {project.approach.map((a, i) => (
            <Reveal key={a.title} delay={i * 70} className="bg-[var(--bg)] p-8 md:p-10">
              <p className="t-meta text-[var(--brand)]">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-4 text-lg font-extrabold tracking-[-0.01em] text-[var(--ink)]">{a.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">{a.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProductBlock({ project }: { project: Project }) {
  const captions: Record<string, string> = {
    [project.shots[1]]:
      project.slug === 'dawnpulse'
        ? 'The briefing is the interface: one plain-English read of the day, designed to be finished in sixty seconds.'
        : 'The system is the design: Diagnose → Automate → Manage → Deliver, visible in every page.',
    [project.shots[2]]:
      project.slug === 'dawnpulse'
        ? 'Brand, marketing site and product experience shipped as one system: complex data, delivered calmly.'
        : 'Course cards, stage navigation and curriculum templates shipped as one component library.',
  }
  return (
    <section className="bg-[var(--bg-dark)] px-5 py-14 text-[var(--on-dark)] md:px-10 md:py-20" aria-labelledby="cs-product">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <h2 id="cs-product" className="s-label s-label-on-dark"><span className="n">04</span> Product</h2>
        </Reveal>
        <div className="mt-10 space-y-12 md:space-y-16">
          {project.shots.slice(1).map((s, i) => (
            <Reveal key={s} delay={i * 80}>
              <figure>
                <div className="frame frame-dark">
                  <img
                    src={`/work/${s}.png`}
                    alt={`${project.name} — product detail ${i + 1}`}
                    width={1440}
                    height={900}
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

function EvidenceBlock({ project }: { project: Project }) {
  return (
    <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="cs-evidence">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <h2 id="cs-evidence" className="s-label"><span className="n">05</span> Evidence</h2>
        </Reveal>
        <ol className="mt-10 grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-3">
          {project.outcomes.map((o, i) => (
            <Reveal as="li" key={o.label} delay={i * 70} className="bg-[var(--bg)] p-8 md:p-10">
              <h3 className="t-sec text-[var(--brand)]">{o.value}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{o.label}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={120}>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
            Outcomes as designed and delivered — no invented metrics. What was validated with real users is documented in the process itself.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
