import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import MeshBackground from '@/components/MeshBackground'
import { Reveal } from '@/components/Reveal'

/**
 * Specialized service — Explainable AI for Enterprise.
 * Route: /services/ai-trust-ux (registered in App.tsx before /services/:slug).
 */
export default function AiTrustUxPage() {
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
                <li aria-current="page">Explainable AI</li>
              </ol>
            </nav>
          </Reveal>
          <Reveal delay={80}>
            <h1 id="hero-heading" className="t-page mt-5 max-w-3xl">
              AI is hard to understand or trust. Let’s fix that.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lede mt-6 max-w-2xl text-[var(--on-dark-dim)]">
              Explainable AI design for enterprise products — where a wrong or unclear answer isn’t an
              inconvenience, it’s a liability.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/services/ux-design-audit" className="btn">
                Request an AI UX Audit →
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
              Generic AI UX fails in regulated industries.
            </h2>
          </Reveal>
          <ol className="mt-12 border-t border-[var(--border)]">
            {[
              {
                t: 'No audit trail',
                d: 'When a decision can’t be traced back to its inputs and reasoning, compliance teams can’t sign off — and users can’t defend the outcome to their own stakeholders.',
              },
              {
                t: 'Unclear confidence',
                d: 'The interface presents every answer with the same certainty, whether the model was sure or guessing. Users learn to distrust all of it, or worse, trust the wrong parts.',
              },
              {
                t: 'No user override',
                d: 'When people can’t correct, reject or escalate an AI output, the product asks them to take responsibility without giving them control. In enterprise, that’s a deal-breaker.',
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
              Design for explainability first.
            </h2>
          </Reveal>
          <ol className="mt-12 grid grid-cols-1 gap-px bg-[var(--on-dark-dim)]/25 md:grid-cols-3">
            {[
              {
                t: 'Explainability',
                d: 'Every AI output shows its work: what data it used, why it answered the way it did, and where the answer came from — in language the user’s auditor would accept.',
              },
              {
                t: 'Uncertainty made visible',
                d: 'Confidence isn’t hidden in a log. The interface shows when the model is sure, when it isn’t, and what that means for the decision the user is about to make.',
              },
              {
                t: 'Human-in-the-loop workflows',
                d: 'Review, correct, override and escalate are designed as first-class flows, not edge cases. The human stays accountable, and the product makes that practical.',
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
              <Link to="/services/ai-ml-experience" className="u-link font-bold text-[var(--on-dark)]">
                AI/ML Experience
              </Link>{' '}
              practice, applied to the constraints of enterprise: regulated data, audit requirements and users who
              answer for the outcome.
            </p>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="cta-heading">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <h2 id="cta-heading" className="t-sec max-w-2xl text-[var(--ink)]">
              Start with what users don’t trust.
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
              A focused audit of your AI feature: where trust breaks down, what the interface is hiding, and what to
              fix first. A professional paid engagement with a defined scope.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <Link to="/services/ux-design-audit" className="btn mt-8">
              Request an AI UX Audit →
            </Link>
          </Reveal>
        </div>
      </section>
    </Layout>
  )
}
