import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'

const journey = [
  { n: '01', title: 'Graphic design', desc: 'Visual communication, typography, composition and brand identity.' },
  { n: '02', title: 'Web design', desc: 'Layout, navigation and content structure, learned by shipping websites people actually used.' },
  { n: '03', title: 'Frontend development', desc: 'A practical understanding of how design becomes a working product, and what design decisions cost to build.' },
  { n: '04', title: 'Product design', desc: 'Complex workflows, information architecture and enterprise products. The discipline the other three were pointing at.' },
]

/**
 * 09 — PERSONAL AUTHORITY. The person behind the practice, in plain facts
 * pulled from the About page: the four-discipline journey, 18+ years of
 * experience (10+ in UX and product design), and a link to the full story.
 * Typography and hairline rows only, plus the existing real portrait.
 */
export default function PersonalAuthority() {
  return (
    <section className="border-t border-[var(--border)] px-5 py-16 md:px-10 md:py-24" aria-labelledby="authority-heading">
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-4">
          <Reveal>
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--brand-text)]">
              The person you work with
            </p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="authority-heading" className="t-sec mt-4 max-w-md text-[var(--ink)]">
              Four disciplines, learned in order. Each one is still in the work.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-8 rounded-[var(--r-xl)] bg-[var(--pale)] p-4">
              <img
                src="/priyankar-portrait.jpg"
                alt="Priyankar P, independent product designer"
                width="640"
                height="963"
                loading="lazy"
                className="w-full max-w-[220px] rounded-[var(--r-md)] grayscale transition-[filter] duration-500 hover:grayscale-0"
              />
            </div>
          </Reveal>
        </div>
        <div className="md:col-span-8">
          <Reveal delay={80}>
            <ol className="border-t border-[var(--border)]">
              {journey.map((j) => (
                <li key={j.n} className="grid grid-cols-1 gap-1 border-b border-[var(--border)] py-6 md:grid-cols-12 md:items-baseline md:gap-8">
                  <span aria-hidden className="text-sm font-semibold tracking-[0.08em] text-[var(--brand-text)] md:col-span-2">
                    {j.n}
                  </span>
                  <h3 className="text-lg font-semibold tracking-[-0.01em] text-[var(--ink)] md:col-span-4">{j.title}</h3>
                  <p className="text-[15px] leading-relaxed text-[var(--text-secondary)] md:col-span-6">{j.desc}</p>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-8 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
              18+ years across design, digital and frontend development, with 10+ years in UX and product design.
              That combination means I understand design beyond how an interface looks, including how people use it
              and how development teams build it.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-6">
              <Link to="/about" className="u-link text-sm font-semibold text-[var(--brand-text)]">
                More about how I got here
              </Link>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
