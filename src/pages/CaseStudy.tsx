import { Link, Navigate, useParams } from 'react-router'
import Layout from '@/sections/Layout'
import { getProject, projects } from '@/data/projects'
import { Reveal } from '@/components/Reveal'
import { Rollover } from '@/components/Rollover'
import Motif from '@/components/Motif'
import MeshBackground from '@/components/MeshBackground'
import { StoryBlocks } from '@/pages/CaseStudyExtras'

/**
 * Case study — a fifteen-part editorial product story:
 * Project Overview → Business Context → Challenge → User Problems →
 * Discovery & Research → Key Insights → UX Strategy → IA → User Flows →
 * Wireframes → UI Design → Prototyping → Final Solution → Outcomes → Reflection.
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
        <div className="relative mx-auto max-w-[1360px] pb-10 pt-12 md:pb-12 md:pt-[72px]">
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

      {/* Hero shot — the real product, first thing after the masthead */}
      <section className="px-5 pt-12 md:px-10 md:pt-16" aria-label={`${project.name} product hero`}>
        <Reveal className="mx-auto max-w-[1360px]">
          <div className="frame">
            <img
              src={`/work/${project.shots[0]}.webp`}
              alt={`${project.name} — ${project.tagline}`}
              width={project.slug === 'dawnpulse' ? 1920 : 2160}
              height={project.slug === 'dawnpulse' ? 1080 : 1350}
              loading="eager"
              fetchPriority="high"
              className="w-full img-fade"
            />
          </div>
        </Reveal>
      </section>

      {/* The fifteen-part story, in order */}
      <StoryBlocks project={project} />

      {/* Next project */}
      <section className="border-t border-[var(--border)] px-5 py-14 md:px-10 md:py-20" aria-labelledby="cs-next">
        <Reveal className="mx-auto max-w-[1360px]">
          <h2 id="cs-next" className="t-meta text-[var(--text-muted)]">Next case study</h2>
          <Link to={`/work/${next.slug}`} className="group mt-4 block">
            <h3 className="t-sec text-[var(--ink)] transition-colors group-hover:text-[var(--brand)]">{next.name}</h3>
            <p className="mt-2 text-[15px] text-[var(--text-secondary)]">{next.result}.</p>
          </Link>
        </Reveal>
      </section>

      {/* Enquiry door — every case study ends with a direct next step */}
      <section className="bg-[var(--bg-dark)] px-5 py-14 text-[var(--on-dark)] md:px-10 md:py-20" aria-labelledby="cs-cta">
        <Reveal className="mx-auto flex max-w-[1360px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 id="cs-cta" className="t-sec">Working on something similar?</h2>
            <p className="mt-4 text-[15px] text-[var(--on-dark-dim)]">
              Tell me what you're building and where it's stuck. You'll get an honest read on whether I can
              help — and what working together would look like.
            </p>
          </div>
          <Link to="/contact" className="btn shrink-0">
            <Rollover text="Start a project" /> →
          </Link>
        </Reveal>
      </section>
    </Layout>
  )
}
