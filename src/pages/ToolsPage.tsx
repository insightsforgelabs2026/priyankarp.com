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
      <section className="relative overflow-hidden px-5 text-[var(--on-dark)] md:px-10" aria-labelledby="tools-heading">
        <MeshBackground />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] lg:block"
          style={{
            WebkitMaskImage: 'linear-gradient(to left, black 55%, transparent 100%)',
            maskImage: 'linear-gradient(to left, black 55%, transparent 100%)',
          }}
        >
          <img
            src="/banners/tools.webp"
            alt=""
            width="1920"
            height="1088"
            loading="eager"
            className="h-full w-full object-cover object-center opacity-80"
          />
        </div>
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
              A simple calculator for the question product teams ask before a redesign: what is friction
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
            <p className="mt-5 max-w-2xl text-base text-[var(--text-secondary)]">
              Users who drop out of a key workflow rarely come back to complain — they just don’t convert, renew or
              expand. Three numbers give you the size of that leak.
            </p>
          </Reveal>
          <Reveal delay={140}>
            <div className="mt-10 max-w-4xl">
              <WorkflowFrictionCalculator />
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  )
}
