import { useEffect } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
import { Fade } from '@/components/anim'

const notes = [
  {
    tag: 'Website Design',
    title: 'A website is a product, not a poster',
    body: 'Treat your website like a product, not a poster. Posters get glanced at once and judged on surface; products get used. The sites that convert have a clear job for every page, a deliberate path from problem to enquiry, and copy that answers the question the visitor actually arrived with.',
  },
  {
    tag: 'UX Design',
    title: 'Complexity doesn’t disappear — it moves',
    body: 'Complexity never disappears — it moves. Every product has essential complexity. Bad design pushes it onto the user; good design absorbs it into structure, defaults and sequencing. The craft of UX is deciding where complexity lives — and having the discipline to keep it away from the interface.',
  },
  {
    tag: 'Product Design',
    title: 'Data-dense products fail on trust, not features',
    body: 'Data-dense products fail on trust before they fail on features. Dashboards, analytics and AI tools rarely lose users because a feature is missing — they lose them because the user can’t tell what the system is claiming, how confident it is, or what to do next. Clear states, honest empty states and legible hierarchy are the real feature work.',
  },
  {
    tag: 'Design Systems',
    title: 'A design system is a promise about the future',
    body: 'A design system is a promise that the hundredth screen gets designed as carefully as the first. Components are the easy part; the real value is that engineering stops re-solving solved problems. If your team is re-deciding button styles, you’re paying design debt on every release.',
  },
  {
    tag: 'Design Engineering',
    title: 'The handoff is where good design goes to die',
    body: 'The handoff is where good design loses fidelity — spacing, states, edge cases, intent, all diluted in translation. When the same person designs and builds, the feedback loop collapses to zero and the shipped product matches the design. That’s not a workflow preference; it’s a quality argument.',
  },
  {
    tag: 'Process',
    title: 'Prototype the risk, not the whole product',
    body: 'Prototype the risk, not the whole product. Prototyping everything is waste; prototyping nothing is gambling. The skill is identifying the two or three decisions that would sink the product if wrong — the core flow, the pricing page, the onboarding — and testing those with realistic prototypes before committing to build.',
  },
]

export default function InsightsPage() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <Layout>
      <PageHero
        eyebrow="Insights"
        title={
          <>
            Notes from <span className="accent-text">20 years of practice.</span>
          </>
        }
        lede="Short, opinionated perspectives on websites, UX and digital products — from real engagements, not content marketing."
      />

      <section className="bg-[var(--navy)] px-5 pb-24 md:px-10 md:pb-32">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2">
          {notes.map((n, i) => (
            <Fade key={n.title} delay={(i % 2) * 0.08}>
              <article className="glass-card flex h-full flex-col rounded-2xl p-7 md:p-9">
                <span className="accent-text text-[11px] font-bold uppercase tracking-[0.1em]">
                  {n.tag}
                </span>
                <h2 className="mt-4 text-2xl font-bold !leading-[1.25] tracking-[-0.01em] text-[var(--ink)]">
                  {n.title}
                </h2>
                <p className="mt-4 text-sm font-normal !leading-relaxed text-[var(--paper-dim)] md:text-[15px]">
                  {n.body}
                </p>
              </article>
            </Fade>
          ))}
        </div>

        <Fade delay={0.1} className="mt-16 text-center">
          <p className="text-sm font-normal text-[var(--paper-dim)]">
            Longer case-study writing lives with the work itself.
          </p>
          <Link to="/work" className="btn-ghost mt-6">
            View Work <span aria-hidden>→</span>
          </Link>
        </Fade>
      </section>
    </Layout>
  )
}
