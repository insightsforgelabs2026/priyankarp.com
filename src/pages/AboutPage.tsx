import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
import { OnePractice } from '@/components/banners'
import { Fade } from '@/components/anim'
import BottomCta from '@/sections/BottomCta'

const bring = [
  ['UX', 'Research, flows, information architecture and the decisions that make complex products understandable.'],
  ['UI', 'Interfaces designed as systems: hierarchy, states, components and the details that hold up in daily use.'],
  ['Visual design', 'Art direction, typography and brand carried through the product, not applied on top of it.'],
  ['Implementation', 'Front-end experience that keeps design grounded in what can actually be built, tested and maintained.'],
]

const how = [
  ['Understand', 'The product, users, business goals and constraints, before any screen is drawn.'],
  ['Define', 'The real problem, stated plainly enough to build against.'],
  ['Design', 'Flows, interactions, interfaces and the system behind them.'],
  ['Validate', 'Prototype, test, refine, before anyone commits to build.'],
  ['Ship', 'Production-ready design and documentation, with implementation support when included.'],
]

const think = [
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

/** About — hero, experience, how I think, how I work, what I bring, selected work, CTA. */
export default function AboutPage() {
  return (
    <Layout>
{/* 1 · Hero — same banner system as Work/Services: light background + bespoke graphic */}
      <PageHero
        eyebrow="About"
        title={
          <>
            Product design, from the problem to the <span className="accent-text">final interface</span>
          </>
        }
        lede="I’m Priyankar P, an independent product designer. I work with companies building complex software, taking products from research and UX through UI, visual design and implementation support. You work directly with me on every decision."

      >
        <OnePractice />
      </PageHero>
      {/* 2 · Experience — what the years bring to a project */}
      <section className="bg-white px-5 py-16 md:px-12 md:py-20" aria-labelledby="experience-heading">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12">
          <Fade className="md:col-span-4">
            <p className="rail-label text-[var(--text-muted)]">Experience</p>
            <h2 id="experience-heading" className="mt-8 text-3xl font-bold !leading-[1.12] tracking-[-0.02em] text-[var(--ink)] md:text-4xl">
              What two decades of design and digital work bring to a project
            </h2>
          </Fade>
          <Fade delay={0.1} className="md:col-span-8">
            <div className="max-w-2xl space-y-6 text-base font-normal !leading-relaxed text-[var(--text-secondary)] md:text-lg">
              <p>
                The early years were spent across design, digital and
                front-end development: brands, websites, campaigns and the
                code behind them. The last ten years have been focused on UX
                and product design for complex software.
              </p>
              <p>
                That combination matters in practice. Product decisions are
                made with an understanding of how interfaces are built, so
                the work doesn’t fall apart between a design file and a
                shipped screen. Brand and visual craft come from the same
                hands as the UX, so the product feels considered rather than
                assembled.
              </p>
            </div>
          </Fade>
        </div>
      </section>

      {/* 3 · How we think — product/UX principles */}
      <section className="border-t border-[var(--border)] bg-[var(--bg-primary)] px-5 py-16 md:px-12 md:py-20" aria-labelledby="think-heading">
        <div className="mx-auto max-w-[1400px]">
          <Fade>
            <p className="rail-label text-[var(--text-muted)]">How we think</p>
            <h2 id="think-heading" className="sr-only">
              Three principles behind the work
            </h2>
          </Fade>
          <div className="mt-10 grid grid-cols-1 gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-3">
            {think.map((b, i) => (
              <Fade key={b.t} delay={i * 0.06} className="bg-white">
                <div className="flex h-full flex-col p-8 md:p-10">
                  <span className="index-num text-xl text-[var(--brand)]">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-4 text-xl font-bold !leading-[1.25] tracking-[-0.01em] text-[var(--ink)]">
                    {b.t}
                  </h3>
                  <p className="mt-3 text-sm font-normal !leading-relaxed text-[var(--text-secondary)]">
                    {b.d}
                  </p>
                </div>
              </Fade>
            ))}
          </div>
        </div>
      </section>

      {/* 4 · How we work — simple credible process */}
      <section className="border-t border-[var(--border)] bg-white px-5 py-16 md:px-12 md:py-20" aria-labelledby="how-heading">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12">
          <Fade className="md:col-span-4">
            <p className="rail-label text-[var(--text-muted)]">How we work</p>
            <h2 id="how-heading" className="mt-8 text-3xl font-bold !leading-[1.12] tracking-[-0.02em] text-[var(--ink)] md:text-4xl">
              Understand. Define. Design. Validate. Ship.
            </h2>
            <Link to="/approach" className="u-link mt-8 inline-block text-sm font-semibold text-[var(--brand)]">
              The approach in detail →
            </Link>
          </Fade>
          <Fade delay={0.1} className="md:col-span-8">
            <ol className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {how.map(([t, d], i) => (
                <li key={t} className="flex items-baseline gap-6 py-5">
                  <span className="index-num w-10 shrink-0 text-lg text-[var(--text-muted)]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="w-28 shrink-0 text-base font-bold text-[var(--ink)]">{t}</span>
                  <span className="text-sm font-normal !leading-relaxed text-[var(--text-secondary)]">{d}</span>
                </li>
              ))}
            </ol>
          </Fade>
        </div>
      </section>

      {/* 5 · What we bring — UX + UI + visual + implementation */}
      <section className="border-t border-[var(--border)] bg-[var(--bg-primary)] px-5 py-16 md:px-12 md:py-20" aria-labelledby="bring-heading">
        <div className="mx-auto max-w-[1400px]">
          <Fade>
            <p className="rail-label text-[var(--text-muted)]">What we bring</p>
            <h2 id="bring-heading" className="sr-only">
              UX, UI, visual design and implementation understanding
            </h2>
          </Fade>
          <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
            {bring.map(([t, d]) => (
              <Fade key={t}>
                <div className="border-t-2 border-[var(--brand)] pt-5">
                  <h3 className="text-xl font-bold tracking-[-0.01em] text-[var(--ink)]">{t}</h3>
                  <p className="mt-2.5 max-w-md text-base font-normal !leading-relaxed text-[var(--text-secondary)]">
                    {d}
                  </p>
                </div>
              </Fade>
            ))}
          </div>
        </div>
        <Fade className="mx-auto mt-12 max-w-[1400px]">
          <Link to="/work" className="u-link text-sm font-semibold text-[var(--brand)]">
            View Work →
          </Link>
        </Fade>
      </section>

      {/* 6 · Closing CTA */}
      <BottomCta />
    </Layout>
  )
}
