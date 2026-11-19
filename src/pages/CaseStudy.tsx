import { Link, Navigate, useParams } from 'react-router'
import Layout from '@/sections/Layout'
import { getProject, projects } from '@/data/projects'
import { Reveal } from '@/components/Reveal'
import MeshBackground from '@/components/MeshBackground'
import { StoryBlocks } from '@/pages/CaseStudyExtras'
import { track } from '@/lib/analytics'

/**
 * Case study — an editorial product story told in seven chapters:
 * Project context, The challenge, Research and insights, Product strategy,
 * UX and interaction design, UI system and delivery, Outcome and reflection.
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
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--brand-on-dark)]">
              {project.category}
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="t-page mt-5 max-w-3xl">{project.name}</h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--on-dark-dim)] md:text-lg">
              {project.lead}
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
              <a
                href={project.liveUrl ?? project.url}
                target="_blank"
                rel="noreferrer"
                className="btn-solid"
                onClick={() => track('Portfolio', { project: project.slug, where: 'case-study-live-url' })}
              >
                Visit the live product
              </a>
              <Link
                to="/contact"
                className="btn-ghost-on-dark"
                onClick={() => track('CTA', { type: 'secondary', location: 'case-study-masthead', project: project.slug })}
              >
                Discuss a similar project
              </Link>
            </div>
          </Reveal>
          <Reveal delay={220}>
            <dl className="mt-8 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-5 border-t border-[var(--on-dark-line)] pt-6 text-[13px] sm:grid-cols-3">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[rgba(255,255,255,0.55)]">Role</dt>
                <dd className="mt-1 text-white">{project.role}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[rgba(255,255,255,0.55)]">Scope</dt>
                <dd className="mt-1 text-white">{project.scope.join(', ')}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[rgba(255,255,255,0.55)]">Live</dt>
                <dd className="mt-1 text-white">
                  <a
                    href={project.liveUrl ?? project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="u-link font-semibold text-[var(--brand-on-dark)]"
                    onClick={() => track('Portfolio', { project: project.slug, where: 'case-study-live-url' })}
                  >
                    Visit site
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
              alt={`${project.name}, ${project.tagline}`}
              width={project.slug === 'dawnpulse' ? 1920 : 2160}
              height={project.slug === 'dawnpulse' ? 1080 : 1350}
              loading="eager"
              fetchPriority="high"
              className="w-full img-fade"
            />
          </div>
        </Reveal>
      </section>

      {/* The story, in seven chapters */}
      <StoryBlocks project={project} />

      {/* Next project */}
      <section className="border-t border-[var(--border)] px-5 py-14 md:px-10 md:py-20" aria-label="Next case study">
        <Reveal className="mx-auto max-w-[1360px]">
          <Link
            to={`/work/${next.slug}`}
            className="group block"
            onClick={() => track('Portfolio', { project: next.slug, where: 'case-study-next' })}
          >
            <h3 className="t-sec text-[var(--ink)] transition-colors group-hover:text-[var(--brand-text)]">{next.name}</h3>
            <p className="mt-2 text-[15px] text-[var(--text-secondary)]">{next.result}.</p>
          </Link>
        </Reveal>
      </section>

      {/* Enquiry door handled by the shared Next Step section in Layout */}
    </Layout>
  )
}
