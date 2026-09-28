import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
import FinalCta from '@/sections/home/FinalCta'
import { Reveal } from '@/components/Reveal'

const principles = [
  {
    t: 'Complexity belongs in the design, not with the user',
    d: 'Products can be complicated. The experience doesn’t have to be. Good design absorbs unnecessary complexity through structure, defaults and clear decisions.',
  },
  {
    t: 'Start with the problem, not the screen',
    d: 'Strong interfaces come from clear decisions about users, workflows and product goals.',
  },
  {
    t: 'Design has to survive implementation',
    d: 'A design is only useful if it can be built, tested and maintained. Front-end experience keeps the work grounded in real constraints.',
  },
]

/** About — the person, the experience, the working principles. */
export default function AboutPage() {
  return (
    <Layout>
      <PageHero
        label="About"
        title="Independent product design, led personally"
        lede="I’m Priyankar P, an independent product designer. 20 years of design experience solving complex digital problems — across industrial, healthcare, e-commerce, AI, gaming, digital marketing, automotive and enterprise. You work directly with me on every decision."
      />

      {/* Experience */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="exp-heading">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <p className="s-label"><span className="n">01</span> Experience</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 id="exp-heading" className="t-sec mt-6 text-[var(--ink)]">
                What two decades of design and digital work bring to a project
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-8">
            <Reveal delay={120}>
              <div className="max-w-2xl space-y-5 text-base leading-relaxed text-[var(--text-secondary)]">
                <p>
                  The early years were spent across design, digital and front-end development: brands, websites, campaigns and the code behind them. The last ten years have been focused on UX and product design for complex software.
                </p>
                <p>
                  That combination matters in practice. Product decisions are made with an understanding of how interfaces are built, so the work doesn’t fall apart between a design file and a shipped screen. Brand and visual craft come from the same hands as the UX, so the product feels considered rather than assembled.
                </p>
              </div>
            </Reveal>
            <Reveal delay={160}>
              <dl className="mt-10 grid max-w-2xl grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2">
                <div className="bg-[var(--bg)] p-6">
                  <dt className="t-sub text-[var(--brand)]">20+</dt>
                  <dd className="mt-1 text-sm text-[var(--text-secondary)]">Years across design, digital and front-end</dd>
                </div>
                <div className="bg-[var(--bg)] p-6">
                  <dt className="t-sub text-[var(--brand)]">10+</dt>
                  <dd className="mt-1 text-sm text-[var(--text-secondary)]">Years in UX and product design</dd>
                </div>
              </dl>
            </Reveal>
            <Reveal delay={200}>
              <h3 className="t-meta mt-10 text-[var(--text-muted)]">Industries</h3>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
                Industrial · Healthcare · E-commerce · AI · Gaming · Digital Marketing · Automotive · Enterprise
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* How we think */}
      <section className="bg-[var(--surface)] px-5 py-14 md:px-10 md:py-20" aria-labelledby="think-heading">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <p className="s-label"><span className="n">02</span> How we think</p>
          </Reveal>
          <h2 id="think-heading" className="sr-only">Three principles behind the work</h2>
          <div className="mt-10 grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p.t} delay={i * 70} className="bg-[var(--surface)] p-8 md:p-10">
                <p className="t-meta text-[var(--brand)]">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-4 text-lg font-extrabold tracking-[-0.01em] text-[var(--ink)]">{p.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{p.d}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <Link to="/work" className="u-link mt-10 inline-block text-sm font-bold text-[var(--brand)]">
              View Work →
            </Link>
          </Reveal>
        </div>
      </section>
      <FinalCta />
    </Layout>
  )
}
