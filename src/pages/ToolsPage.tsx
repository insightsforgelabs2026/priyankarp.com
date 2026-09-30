import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import MeshBackground from '@/components/MeshBackground'
import { Reveal } from '@/components/Reveal'
import WorkflowFrictionCalculator from '@/components/WorkflowFrictionCalculator'

/**
 * Tools — free, practical instruments that demonstrate the studio's approach.
 * Route: /tools (registered in App.tsx).
 */
export default function ToolsPage() {
  return (
    <Layout>
      {/* HERO */}
      <section className="relative px-5 text-[var(--on-dark)] md:px-10" aria-labelledby="tools-heading">
        <MeshBackground />
        <div className="relative mx-auto max-w-[1440px] pb-14 pt-16 md:pb-20 md:pt-24">
          <Reveal>
            <p className="t-meta text-[var(--on-dark-dim)]">
              <span className="text-[var(--brand-on-dark)]">Tools</span>
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 id="tools-heading" className="t-page mt-5 max-w-3xl">
              Put a number on the problem.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lede mt-6 max-w-2xl text-[var(--on-dark-dim)]">
              Simple calculators for the questions product teams ask before a redesign: what is friction actually
              costing?
            </p>
          </Reveal>
        </div>
      </section>

      {/* WORKFLOW FRICTION CALCULATOR */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="wf-heading">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <p className="s-label">Calculator</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="wf-heading" className="t-sec mt-8 max-w-2xl text-[var(--ink)]">
              The cost of workflow friction
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
              Users who drop out of a key workflow rarely come back to complain — they just don’t convert, renew or
              expand. Three numbers give you the size of that leak.
            </p>
          </Reveal>
          <Reveal delay={140}>
            <div className="mt-10 max-w-4xl">
              <WorkflowFrictionCalculator />
            </div>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
              If the number is uncomfortable, the next step is finding where the friction lives.{' '}
              <Link to="/services/ux-design-audit" className="u-link font-bold text-[var(--brand)]">
                Request a UX Audit →
              </Link>
            </p>
          </Reveal>
        </div>
      </section>
    </Layout>
  )
}
