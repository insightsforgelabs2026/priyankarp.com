import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import { Fade, WordReveal } from '@/components/anim'
import { projects } from '@/data/projects'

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
{/* 1 · Hero — dark banner: text woven into a fragment-grid composition */}
      <section aria-labelledby="about-heading" className="relative overflow-hidden border-b border-[var(--on-dark-line)] bg-[var(--bg-inverse)] px-5 text-[var(--on-dark)] md:px-12">
        {/* graphic — fragments resolving into one clear structure, blended behind the text */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <span className="absolute right-[8%] top-[10%] hidden h-[14%] w-[26%] border border-[var(--on-dark-line)] md:block" />
          <span className="absolute right-[22%] top-[30%] hidden h-[20%] w-[14%] bg-[var(--on-dark-line)]/40 md:block" />
          <span className="absolute right-[6%] top-[34%] hidden h-[20%] w-[12%] border border-[var(--on-dark-line)] md:block" />
          <span className="absolute right-[24%] top-[62%] hidden h-[12%] w-[22%] border border-[var(--on-dark-line)] lg:block" />
          <span className="absolute right-[6%] top-[62%] hidden h-[12%] w-[15%] bg-[var(--brand)] md:block" />
          <span className="absolute bottom-0 right-[14%] hidden h-[8%] w-[34%] bg-[var(--on-dark-line)]/25 md:block" />
          {/* soft mask so the text side stays quiet and readable */}
          <span className="absolute inset-0 bg-gradient-to-r from-[var(--bg-inverse)] via-[var(--bg-inverse)]/82 to-[var(--bg-inverse)]/35" />
          <span className="absolute bottom-0 left-0 h-1 w-40 bg-[var(--brand)]" />
        </div>

        <div className="relative mx-auto max-w-[1400px] py-16 md:py-24 lg:py-28">
          <Fade>
            <p className="rail-label rail-label-on-dark text-[var(--on-dark-faint)]">About</p>
          </Fade>
          <WordReveal
            as="h1"
            text="Product design, from the problem to the final interface"
            className="display-page mt-8 max-w-3xl !normal-case text-[var(--on-dark)]"
            stagger={0.04}
          />
          <Fade delay={0.1}>
            <p className="mt-7 max-w-2xl text-lg font-normal !leading-relaxed text-[var(--on-dark-dim)]">
              I’m Priyankar P, an independent product designer. I work with
              companies building complex software, taking products from
              research and UX through UI, visual design and implementation
              support. You work directly with me on every decision.
            </p>
          </Fade>
          <Fade delay={0.16}>
            <p className="mt-8 max-w-2xl border-l-2 border-[var(--brand)] pl-5 text-sm font-medium !leading-relaxed text-[var(--on-dark-dim)]">
              20+ years across design, digital and front-end development,
              with 10+ years focused on UX and product design.
            </p>
          </Fade>
          <Fade delay={0.22}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/contact" className="btn-pill justify-center">
                Start a project <span aria-hidden>→</span>
              </Link>
              <Link to="/work" className="btn-ghost justify-center !border-[var(--on-dark-line)] !text-[var(--on-dark)]">
                View my work <span aria-hidden>→</span>
              </Link>
            </div>
          </Fade>
        </div>
      </section>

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

      {/* 3 · How I think — product/UX principles */}
      <section className="border-t border-[var(--border)] bg-[var(--bg-primary)] px-5 py-16 md:px-12 md:py-20" aria-labelledby="think-heading">
        <div className="mx-auto max-w-[1400px]">
          <Fade>
            <p className="rail-label text-[var(--text-muted)]">How I think</p>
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

      {/* 4 · How I work — simple credible process */}
      <section className="border-t border-[var(--border)] bg-white px-5 py-16 md:px-12 md:py-20" aria-labelledby="how-heading">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12">
          <Fade className="md:col-span-4">
            <p className="rail-label text-[var(--text-muted)]">How I work</p>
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

      {/* 5 · What I bring — UX + UI + visual + implementation */}
      <section className="border-t border-[var(--border)] bg-[var(--bg-primary)] px-5 py-16 md:px-12 md:py-20" aria-labelledby="bring-heading">
        <div className="mx-auto max-w-[1400px]">
          <Fade>
            <p className="rail-label text-[var(--text-muted)]">What I bring</p>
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
      </section>

      {/* 6 · Selected work — real projects with case-study links */}
      <section className="border-t border-[var(--border)] bg-white px-5 py-16 md:px-12 md:py-20" aria-labelledby="work-heading">
        <div className="mx-auto max-w-[1400px]">
          <Fade>
            <div className="flex items-baseline justify-between gap-6">
              <p className="rail-label text-[var(--text-muted)]">Selected work</p>
              <Link to="/work" className="u-link text-sm font-semibold text-[var(--brand)]">
                All work →
              </Link>
            </div>
            <h2 id="work-heading" className="sr-only">Selected case studies</h2>
          </Fade>
          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8">
            {projects.map((p, i) => (
              <Fade key={p.slug} delay={i * 0.06}>
                <Link
                  to={`/work/${p.slug}`}
                  className="group block"
                  aria-label={`${p.name} case study: ${p.tagline}`}
                >
                  <div className="overflow-hidden border border-[var(--border)] bg-[var(--bg-primary)]">
                    <img
                      src={`/work/${p.shots[0]}.png`}
                      alt={`${p.name}, ${p.tagline}`}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-6">
                    <div>
                      <p className="text-xl font-bold tracking-[-0.01em] text-[var(--ink)]">
                        {p.name}
                      </p>
                      <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">
                        {p.category}
                      </p>
                    </div>
                    <span aria-hidden className="text-xl text-[var(--brand)] transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                  <p className="mt-2 max-w-md text-sm font-normal !leading-relaxed text-[var(--text-secondary)]">
                    {p.tagline}
                  </p>
                </Link>
              </Fade>
            ))}
          </div>
        </div>
      </section>

      {/* 7 · Start a project — final CTA */}
      <section className="border-t border-[var(--on-dark-line)] bg-[var(--bg-inverse)] px-5 py-16 text-[var(--on-dark)] md:px-12 md:py-24" aria-labelledby="cta-heading">
        <div className="mx-auto max-w-[1400px]">
          <Fade>
            <p className="rail-label rail-label-on-dark text-[var(--on-dark-faint)]">
              Start a project
            </p>
            <h2 id="cta-heading" className="display-sec mt-8 max-w-2xl text-[var(--on-dark)]">
              Have a product that needs <span className="text-[var(--brand)]">serious design?</span>
            </h2>
          </Fade>
          <Fade delay={0.1}>
            <p className="mt-6 max-w-xl text-base font-normal !leading-relaxed text-[var(--on-dark-dim)] md:text-lg">
              Tell me what you're building, what needs to change, and where
              you need help. You'll hear back personally with a considered
              reply, not a sales script.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/contact" className="btn-pill justify-center">
                Start a project <span aria-hidden>→</span>
              </Link>
              <a href="mailto:hello@priyankarp.com" className="btn-ghost justify-center !border-[var(--on-dark-line)] !text-[var(--on-dark)]">
                hello@priyankarp.com
              </a>
            </div>
          </Fade>
        </div>
      </section>
    </Layout>
  )
}
