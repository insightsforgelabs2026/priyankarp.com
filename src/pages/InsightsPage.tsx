import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
import { Reveal } from '@/components/Reveal'

type Note = {
  title: string
  date: string
  standfirst: string
  paragraphs: string[]
}

const notes: Note[] = [
  {
    title: 'Audit before you redesign',
    date: 'September 2026',
    standfirst: 'Most redesigns fail because they redesign the wrong thing.',
    paragraphs: [
      'A redesign starts with an assumption: that the team knows what is broken. Sometimes that assumption is right. Often it is a guess wearing a roadmap. Screens get redrawn, the navigation gets reshuffled, and six months later the same numbers refuse to move — because the real problem was never on the screens anyone looked at.',
      'An audit reverses the order. Before anything is redesigned, the existing product is read closely: the key flows, the navigation, the hierarchy, the places users hesitate or leave. What comes out is not a mood board but a ranked list — what is confusing, what it is costing, and what to fix first.',
      'The redesign that follows is smaller, faster and far more likely to work, because it is aimed at something. And if the audit says the product needs less redesign than expected, that is money kept. A diagnosis you can act on beats a redesign you have to hope for.',
    ],
  },
  {
    title: 'AI features fail at the interface, not the model',
    date: 'September 2026',
    standfirst: 'Users don’t distrust AI because it’s wrong sometimes. They distrust it because they can’t tell when.',
    paragraphs: [
      'Most AI features present every answer with the same confidence. The model was certain, or it was guessing — the interface doesn’t say. So users make their own rule: trust it all, or trust none of it. Neither rule is good for the product.',
      'The fix is rarely a better model. It is a more honest interface: showing what the answer was based on, making uncertainty visible instead of hiding it in a log, and giving people a designed way to correct, reject or escalate. Review and override shouldn’t be edge cases. In a serious product they are the main flow.',
      'This is what “explainable AI” actually means in practice — not a technical appendix, but an interface where a user can answer three questions at a glance: what did it do, why, and what do I do if it’s wrong. AI that can’t answer those questions is a demo, not a feature.',
    ],
  },
  {
    title: 'Legacy software doesn’t need a rewrite. It needs a map.',
    date: 'September 2026',
    standfirst: 'When users open support tickets to find a screen, the problem isn’t training. It’s structure.',
    paragraphs: [
      'Enterprise and ERP products grow by addition. Every feature made sense when it shipped; together they make a product nobody can hold in their head. The instinct is to redesign everything. The instinct is wrong — the backend can’t be rewritten, the users can’t be retrained overnight, and a big-bang redesign breaks the workflows that do work.',
      'What works is slower and more useful: map the whole product first. What exists, what users actually do, and where the structure fights them. That map — a new information architecture — is the deliverable everything else hangs on. Only then do screens get redrawn, core tasks first, in phases that respect release reality.',
      'Users get relief early. Engineering isn’t handed a rewrite. Support volume drops because the product stops needing a guide. Modernization is not a coat of paint; it is structure, then screens, in that order.',
    ],
  },
]

/** INSIGHTS — short studio notes. Opinion and practice, no invented case data. */
export default function InsightsPage() {
  return (
    <Layout>
      <PageHero
        label="Insights"
        title="Notes on product design."
        lede="Short essays from the studio’s practice — on auditing before redesigning, making AI understandable, and modernizing the software teams are stuck with."
      />

      <section className="px-5 pb-16 md:px-10 md:pb-24" aria-label="Studio notes">
        <div className="mx-auto max-w-[1440px]">
          {notes.map((n, i) => (
            <Reveal key={n.title} delay={i * 40}>
              <article className="grid grid-cols-1 gap-8 border-t border-[var(--border)] py-14 md:grid-cols-12 md:py-16">
                <div className="md:col-span-4">
                  <p className="t-meta text-[var(--text-muted)]">{n.date}</p>
                  <h2 className="t-sub mt-4 text-[var(--ink)]">{n.title}</h2>
                  <p className="mt-4 text-[15px] font-semibold leading-relaxed text-[var(--brand)]">
                    {n.standfirst}
                  </p>
                </div>
                <div className="md:col-span-7 md:col-start-6">
                  {n.paragraphs.map((p) => (
                    <p
                      key={p.slice(0, 24)}
                      className="mb-5 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)]"
                    >
                      {p}
                    </p>
                  ))}
                  <p className="t-meta mt-8 text-[var(--text-muted)]">— Priyankar</p>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal delay={120}>
            <div className="border-t border-[var(--border)] pt-14">
              <p className="max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
                These notes reflect how the studio works. If one of them describes your product, the next step
                is a conversation.
              </p>
              <Link to="/contact" className="btn mt-6">
                Discuss a Project →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  )
}
