import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const shifts = [
  {
    title: 'AI explains itself, or users leave',
    desc: 'Products like ChatGPT, Claude and Perplexity trained users to expect a visible answer trail: what the AI did, what it used, where it might be wrong. Products that hide this lose trust fast.',
  },
  {
    title: 'Control beats automation',
    desc: 'The strongest AI features keep a human in the loop: review before send, edit before apply, undo always available. Full automation without control reads as risk, not convenience.',
  },
  {
    title: 'Error states are the real design work',
    desc: 'AI is wrong sometimes. Studios that design AI well, from Fantasy and First Studios to in-house teams at Linear and Notion, invest most in uncertainty, fallback and correction states, not the happy path.',
  },
]

/**
 * AI UX ERA — what is happening in AI product design right now, and how
 * leading teams handle it. Positions the practice inside the current design
 * era without claiming any client relationship with the companies named.
 */
export default function AiUxEra() {
  return (
    <section className="bg-[var(--bg-dark)] px-5 py-16 text-[var(--on-dark)] md:px-10 md:py-28" aria-labelledby="ai-era-heading">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <p className="t-meta text-[var(--brand-on-dark)]">AI product design, right now</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 id="ai-era-heading" className="t-sec mt-5 max-w-2xl">
            What good AI UX looks like in this design era.
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
            The bar has moved. Users compare every AI feature against the best ones they have used. These are the patterns I design for.
          </p>
        </Reveal>
        <ul className="mt-14 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-3">
          {shifts.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 60}>
              <h3 className="text-lg font-semibold tracking-[-0.01em]">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--on-dark-dim)]">{s.desc}</p>
            </Reveal>
          ))}
        </ul>
        <Reveal delay={200}>
          <p className="mt-12">
            <Link to="/services/ai-product-design" className="u-link text-sm font-semibold text-[var(--brand-on-dark)]">
              See how I design AI products
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
