import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import { Reveal } from '@/components/Reveal'
import BannerArt from '@/components/BannerArt'
import { track } from '@/lib/analytics'

const notes = [
  {
    id: 'diagnostic-first',
    title: 'Most products don’t need a redesign. They need a diagnosis.',
    body: [
      'When a product feels slow, confusing or “old”, the instinct is to redesign it. But a redesign rewrites everything, including the parts that work. Teams spend months and budget, ship a new look, and discover the real problem survived the redesign untouched.',
      'A structured diagnostic inverts the order. Review the five workflows that matter most, rank what is actually broken by severity, and fix those first. In most products the expensive problems are concentrated: one confusing onboarding step, one buried action, one flow with three steps too many. Fixing the top five issues usually delivers more value than resurfacing fifty screens.',
      'Redesigns have their place, when the underlying structure is wrong or the product has outgrown its architecture. The point is that the decision should follow evidence, not precede it.',
    ],
  },
  {
    id: 'trustworthy-ai',
    title: 'An AI feature earns trust the same way a colleague does.',
    body: [
      'Users extend trust to software the way they extend it to people: slowly, and withdrawn quickly. An AI feature that is right nine times out of ten and silent about the tenth trains users to check everything, which destroys the value it was built to create.',
      'The design patterns that build trust are unglamorous. Show what the AI based its answer on. Label confidence honestly instead of presenting every output with the same certainty. Make correction cheap: one tap to fix, and the fix teaches the system. And always leave the human in charge of actions that cost money or reputation.',
      'None of this requires better models. It requires designing the experience around the model with the same care as the model itself.',
    ],
  },
  {
    id: 'design-systems-payoff',
    title: 'A design system pays for itself in the second feature, not the first.',
    body: [
      'The first feature built on a new design system is always slower than building it ad hoc. Tokens need defining, components need documenting, and the team needs to learn the rules. Companies that judge the system at feature one usually abandon it.',
      'The return arrives from feature two onward: no re-deciding button styles, no re-building form patterns, no drift between design and code. Reviews get faster because there is a shared reference for what “correct” looks like. Onboarding a new developer stops meaning a tour of five contradictory button implementations.',
      'The practical advice: start smaller than you think. Tokens, the ten components every screen uses, and documentation people actually read. A small system everyone uses beats a comprehensive one nobody maintains.',
    ],
  },
]

/** Insights — working notes from the practice. No invented clients or metrics. */
export default function InsightsPage() {
  return (
    <Layout>
      <section className="relative overflow-hidden px-5 md:px-10" aria-labelledby="ins-hero">
        {/* square grid with registration frame, right side */}
        <BannerArt variant="grid" tone="onLight" opacity={0.12} className="bottom-0 right-0 hidden h-full w-[360px] md:block" />
        <div className="relative mx-auto max-w-[1360px] pb-12 pt-12 md:pb-16 md:pt-20">
          <Reveal>
            <p className="t-meta text-[var(--brand-text)]">Insights</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 id="ins-hero" className="t-page mt-5 max-w-3xl text-[var(--ink)]">
              Notes on building products that work.
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
              Working notes from the practice: diagnostics, trustworthy AI features and design
              systems that pay back. The reasoning behind how I work.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-14 md:px-10 md:py-20" aria-label="Notes">
        <div className="mx-auto max-w-[1360px]">
          {notes.map((n, i) => (
            <Reveal key={n.id} delay={i * 40}>
              <article id={n.id} className="scroll-mt-24 border-t border-[var(--border)] py-14 first:border-t-0 first:pt-0">
                <div>
                  <p className="t-meta text-[var(--brand-text)]">Note {i + 1}</p>
                  <h2 className="t-sec mt-3 max-w-3xl text-[var(--ink)]">{n.title}</h2>
                  <div className="mt-6 max-w-2xl space-y-5">
                    {n.body.map((p, j) => (
                      <p key={j} className="text-base leading-relaxed text-[var(--text-secondary)]">{p}</p>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
          <Reveal delay={120}>
            <div className="border-t border-[var(--border)] pt-12">
              <p className="max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
                Have a product problem these notes touch on? The fastest way to get a
                senior read on it is a short conversation.
              </p>
              <div className="mt-6">
                <Link to="/contact" className="btn" onClick={() => track('CTA', { type: 'primary', location: 'insights' })}>
                  Start a project
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  )
}
