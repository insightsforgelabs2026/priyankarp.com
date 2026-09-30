import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import MeshBackground from '@/components/MeshBackground'
import { Reveal } from '@/components/Reveal'

/**
 * Specialized service — Complex Workflow & ERP UX.
 * Route: /services/legacy-modernization (registered in App.tsx before /services/:slug).
 */
export default function LegacyModernizationPage() {
  return (
    <Layout>
      {/* HERO */}
      <section className="relative px-5 text-[var(--on-dark)] md:px-10" aria-labelledby="hero-heading">
        <MeshBackground />
        <div className="relative mx-auto max-w-[1440px] pb-14 pt-16 md:pb-20 md:pt-24">
          <Reveal>
            <nav className="t-meta text-[var(--on-dark-dim)]" aria-label="Breadcrumb">
              <ol className="flex items-center">
                <li>
                  <Link to="/services" className="u-link text-[var(--brand-on-dark)]">
                    Services
                  </Link>
                </li>
                <li aria-hidden>
                  <span className="mx-2">/</span>
                </li>
                <li aria-current="page">Legacy Modernization</li>
              </ol>
            </nav>
          </Reveal>
          <Reveal delay={80}>
            <h1 id="hero-heading" className="t-page mt-5 max-w-3xl">
              Your product is powerful, but users are stuck in legacy workflows.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lede mt-6 max-w-2xl text-[var(--on-dark-dim)]">
              UX modernization for complex enterprise and ERP software — the experience catches up with the
              capability, without breaking what already works.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/contact" className="btn">
                Discuss Your Workflow →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* THE PROBLEM */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="problem-heading">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <p className="s-label">The problem</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="problem-heading" className="t-sec mt-8 max-w-2xl text-[var(--ink)]">
              The product grew. The experience didn’t.
            </h2>
          </Reveal>
          <ol className="mt-12 border-t border-[var(--border)]">
            {[
              {
                t: 'Feature bloat',
                d: 'Years of releases stacked capability on capability. Every feature made sense when it shipped; together they make a product nobody can hold in their head.',
              },
              {
                t: 'Dense data tables',
                d: 'The core workflow lives inside grids of forty columns and nested filters. The information is all there. Finding the row that matters takes experience new users don’t have.',
              },
              {
                t: 'Navigation that needs a support ticket',
                d: 'When users open support tickets to find a screen, the problem isn’t training. It’s structure. Support volume is the interface invoice.',
              },
            ].map((p, i) => (
              <Reveal as="li" key={p.t} delay={i * 60} className="grid grid-cols-1 gap-3 border-b border-[var(--border)] py-9 md:grid-cols-11 md:gap-8">
                <h3 className="t-sub text-[var(--ink)] md:col-span-4">{p.t}</h3>
                <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)] md:col-span-7">{p.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* THE APPROACH */}
      <section className="bg-[var(--bg-dark)] px-5 py-14 text-[var(--on-dark)] md:px-10 md:py-20" aria-labelledby="approach-heading">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <p className="s-label !text-[var(--brand-on-dark)]">The approach</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="approach-heading" className="t-sec mt-8 max-w-2xl">
              Structure before screens.
            </h2>
          </Reveal>
          <ol className="mt-12 grid grid-cols-1 gap-px bg-[var(--on-dark-dim)]/25 md:grid-cols-3">
            {[
              {
                t: 'Information architecture first',
                d: 'Before any screen is redrawn, the whole product is mapped: what exists, what users actually do, and where the structure fights them. The new IA is the deliverable everything else hangs on.',
              },
              {
                t: 'Workflow simplification',
                d: 'Core tasks are rebuilt around the user’s goal, not the database’s shape. Steps come out, decisions get clearer, and dense views earn their density.',
              },
              {
                t: 'Phased modernization',
                d: 'Redesign in phases that respect backend logic and release reality. Users get relief early, engineering isn’t handed a big-bang rewrite, and nothing breaks in between.',
              },
            ].map((p, i) => (
              <Reveal as="li" key={p.t} delay={i * 60} className="bg-[var(--bg-dark)] p-7 md:p-9">
                <h3 className="text-lg font-extrabold tracking-[-0.01em] text-[var(--brand-on-dark)]">{p.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--on-dark-dim)]">{p.d}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={140}>
            <p className="mt-10 max-w-2xl text-base leading-relaxed text-[var(--on-dark-dim)]">
              This work sits inside the studio’s{' '}
              <Link to="/services/product-design" className="u-link font-bold text-[var(--on-dark)]">
                Product Design
              </Link>{' '}
              practice, applied to multi-role, high-density software where the backend can’t simply be rewritten.
            </p>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="cta-heading">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <h2 id="cta-heading" className="t-sec max-w-2xl text-[var(--ink)]">
              Describe the workflow. I’ll tell you honestly what it needs.
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
              A short conversation about where users get stuck, what the backend constrains, and whether a phased
              modernization is the right shape for it.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <Link to="/contact" className="btn mt-8">
              Discuss Your Workflow →
            </Link>
          </Reveal>
        </div>
      </section>
    </Layout>
  )
}
