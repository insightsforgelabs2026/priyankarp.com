import { Link, Navigate, useParams } from 'react-router'
import Layout from '@/sections/Layout'
import { getProject, projects, type Project } from '@/data/projects'
import { Reveal } from '@/components/Reveal'
import { Rollover } from '@/components/Rollover'
import Motif from '@/components/Motif'
import MeshBackground from '@/components/MeshBackground'
import BannerAccent from '@/components/BannerAccent'
import { StoryExtras } from '@/pages/CaseStudyExtras'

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
      <section className="relative px-5 text-[var(--on-dark)] md:px-10">
        <MeshBackground />
        <BannerAccent variant="work" />
        <div className="relative mx-auto max-w-[1440px] pb-12 pt-16 md:pb-16 md:pt-24">
          <Reveal>
            <nav className="t-meta text-[var(--on-dark-dim)]" aria-label="Breadcrumb">
              <ol className="flex items-center">
                <li><Link to="/work" className="u-link text-[var(--brand-on-dark)]">Work</Link></li>
                <li aria-hidden><span className="mx-2">/</span></li>
                <li aria-current="page">{project.category}</li>
              </ol>
            </nav>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="t-page mt-5 max-w-3xl">{project.name}</h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lede mt-6 max-w-2xl text-[var(--on-dark-dim)]">{project.overview}</p>
          </Reveal>
          <Reveal delay={200}>
            <Motif onDark className="mt-10" />
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-8 max-w-2xl text-sm text-[var(--on-dark-dim)]">
              One of two products designed end to end for the same client — the other is{' '}
              <Link
                to={project.slug === 'dawnpulse' ? '/work/framework-first' : '/work/dawnpulse'}
                className="u-link font-semibold text-[var(--brand-on-dark)]"
              >
                {project.slug === 'dawnpulse' ? 'Framework First' : 'DawnPulse'}
              </Link>.
            </p>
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

      <ContextBlock project={project} />
      <ProblemBlock project={project} />
      <ProcessBlock project={project} />
      <DecisionsBlock project={project} />
      <ProductBlock project={project} />
      {/* story sections the main blocks don't cover — Key insights,
          Validation, Reflection (skipped automatically if already rendered) */}
      <StoryExtras project={project} />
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

      {/* Enquiry door — every case study ends with a direct next step */}
      <section className="bg-[var(--bg-dark)] px-5 py-14 text-[var(--on-dark)] md:px-10 md:py-20" aria-labelledby="cs-cta">
        <Reveal className="mx-auto flex max-w-[1440px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 id="cs-cta" className="t-sec">Working on something similar?</h2>
            <p className="mt-4 text-[15px] text-[var(--on-dark-dim)]">
              Tell me what you're building and where it's stuck. You'll get an honest read on whether I can
              help — and what working together would look like.
            </p>
          </div>
          <Link to="/contact" className="btn shrink-0">
            <Rollover text="Book a Strategy Call" /> →
          </Link>
        </Reveal>
      </section>
    </Layout>
  )
}

function ContextBlock({ project }: { project: Project }) {
  return (
    <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="cs-context">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <Reveal>
            <p className="s-label">Context</p>
          </Reveal>
        </div>
        <div className="md:col-span-8">
          <Reveal delay={80}>
            <h2 id="cs-context" className="t-sub max-w-2xl text-[var(--ink)]">{project.tagline}.</h2>
            <p className="mt-4 max-w-2xl text-base text-[var(--text-secondary)]">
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
            <p className="s-label">Problem</p>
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

function ProcessBlock({ project }: { project: Project }) {
  return (
    <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="cs-process">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <h2 id="cs-process" className="s-label">Process</h2>
        </Reveal>
        <ol className="mt-10 border-t border-[var(--border)]">
          {project.process.map((step, i) => (
            <Reveal as="li" key={step.n} delay={i * 50} className="border-b border-[var(--border)]">
              <div className="grid grid-cols-1 gap-2 py-7 md:grid-cols-12 md:gap-8">
                <p className="t-meta text-[var(--brand)] md:col-span-2">{step.name}</p>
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

function DecisionsBlock({ project }: { project: Project }) {
  return (
    <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="cs-decisions">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <h2 id="cs-decisions" className="s-label">Key decisions</h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-3">
          {project.approach.map((a, i) => (
            <Reveal key={a.title} delay={i * 70} className="bg-[var(--bg)] p-8 md:p-10">
              <h3 className="mt-4 text-lg font-semibold tracking-[-0.01em] text-[var(--ink)]">{a.title}</h3>
              <p className="mt-3 text-[15px] text-[var(--text-secondary)]">{a.desc}</p>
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
        : 'The system is the design: Diagnose → Automate → Manage → Deliver, visible on every page.',
    [project.shots[2]]:
      project.slug === 'dawnpulse'
        ? 'The Data Health Score grades data reliability layer by layer — unrated layers are shown, never guessed.'
        : 'Course cards, stage navigation and curriculum templates shipped as one component library.',
  }
  return (
    <section className="bg-[var(--bg-dark)] px-5 py-14 text-[var(--on-dark)] md:px-10 md:py-20" aria-labelledby="cs-product">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <h2 id="cs-product" className="s-label s-label-on-dark">Product</h2>
        </Reveal>
        <div className="mt-10 space-y-12 md:space-y-16">
          {project.shots.slice(1).map((s, i) => (
            <Reveal key={s} delay={i * 80}>
              <figure>
                <div className="frame frame-dark">
                  <img
                    src={`/work/${s}.webp`}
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

function EvidenceBlock({ project }: { project: Project }) {
  return (
    <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="cs-evidence">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <h2 id="cs-evidence" className="s-label">What was delivered</h2>
        </Reveal>
        <ol className="mt-10 grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-3">
          {project.outcomes.map((o, i) => (
            <Reveal as="li" key={o.label} delay={i * 70} className="bg-[var(--bg)] p-8 md:p-10">
              <h3 className="t-sec text-[var(--brand)]">{o.value}</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{o.label}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={120}>
          <p className="mt-6 max-w-2xl text-sm text-[var(--text-muted)]">
            These are delivery facts — what the design contains, not business results. The products are live and in use; measurable outcomes will be reported here when the client shares them. What was validated with real users during the process is documented above.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
