import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const reasons = [
  {
    n: '01',
    title: 'Senior judgment on every decision',
    body: 'There is no hand-off. The person in the first conversation is the person who researches, designs, validates and stands behind the work. Agencies sell senior attention and staff junior. Here, senior is the whole offer.',
  },
  {
    n: '02',
    title: 'Design that survives implementation',
    body: 'Twenty years across design, digital and front-end development means decisions are made with build reality in mind — nothing falls apart between the design file and the shipped screen, and your engineers get design they can actually build.',
  },
  {
    n: '03',
    title: 'Cross-industry pattern recognition',
    body: 'Industrial, healthcare, e-commerce, AI, gaming, digital marketing, automotive, enterprise. Complex problems repeat across domains — a workflow solved in one industry is often the breakthrough in another. That range is twenty years wide.',
  },
  {
    n: '04',
    title: 'Complexity is the specialty',
    body: 'Multi-role workflows, dense data, AI features users need to trust. The practice is built around products that are hard to make simple — not marketing sites with a dashboard attached.',
  },
  {
    n: '05',
    title: 'Proof over promises',
    body: 'Every claim on this site traces to a documented project, a stated method or a verifiable fact. No invented metrics, no borrowed logos, no testimonial theater.',
  },
]

/** WHY PRIYANKAR P — the differentiation argument, made in full. */
export default function WhyPriyankar() {
  return (
    <section className="bg-[var(--surface)] px-5 py-16 md:px-10 md:py-24" aria-labelledby="why-heading">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <Reveal>
            <p className="s-label"><span className="n">06</span> Why Priyankar P</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="why-heading" className="t-sec mt-6 text-[var(--ink)]">
              What you get that an agency or a hire can’t give you
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-[var(--text-secondary)]">
              The case for an independent senior studio, stated plainly — and backed by the work on this site.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <Link to="/about" className="u-link mt-7 inline-block text-sm font-bold text-[var(--brand)]">
              About the studio →
            </Link>
          </Reveal>
        </div>
        <div className="md:col-span-8">
          <ol className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {reasons.map((r, i) => (
              <Reveal as="li" key={r.n} delay={i * 50} className="grid grid-cols-1 gap-2 py-7 sm:grid-cols-12 sm:gap-6">
                <span className="t-meta text-[var(--brand)] sm:col-span-1">{r.n}</span>
                <h3 className="text-lg font-extrabold tracking-[-0.01em] text-[var(--ink)] sm:col-span-4">{r.title}</h3>
                <p className="text-[15px] leading-relaxed text-[var(--text-secondary)] sm:col-span-7">{r.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
