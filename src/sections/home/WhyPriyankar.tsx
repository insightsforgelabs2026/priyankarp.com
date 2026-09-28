import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const reasons = [
  {
    n: '01',
    title: 'Senior judgment on every decision',
    body: 'There is no hand-off. The person in the first conversation is the person who researches, designs, validates and stands behind the work.',
  },
  {
    n: '02',
    title: 'Design that survives implementation',
    body: 'Two decades across design, digital and front-end development means decisions are made with build reality in mind — nothing falls apart between the file and the shipped screen.',
  },
  {
    n: '03',
    title: 'Complexity is the specialty',
    body: 'Multi-role workflows, enterprise software, AI features, dense data. The practice is built around products that are hard to make simple.',
  },
  {
    n: '04',
    title: 'Proof over promises',
    body: 'Every claim on this site traces to a documented project, a stated method or a verifiable fact. No invented metrics, no borrowed credibility.',
  },
]

/** WHY PRIYANKAR — the differentiation argument, honestly made. */
export default function WhyPriyankar() {
  return (
    <section className="bg-[var(--surface)] px-5 py-16 md:px-10 md:py-24" aria-labelledby="why-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label"><span className="n">06</span> Why Priyankar</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="why-heading" className="t-sec mt-8 max-w-2xl text-[var(--ink)]">
            What you get that an agency or a hire can’t give you
          </h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-2">
          {reasons.map((r, i) => (
            <Reveal key={r.n} delay={i * 60} className="bg-[var(--surface)] p-8 md:p-10">
              <p className="t-meta text-[var(--brand)]">{r.n}</p>
              <h3 className="mt-4 text-lg font-extrabold tracking-[-0.01em] text-[var(--ink)]">{r.title}</h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)]">{r.body}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={160}>
          <Link to="/about" className="u-link mt-10 inline-block text-sm font-bold text-[var(--brand)]">
            About the studio →
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
