import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import { projects } from '@/data/projects'
import { Reveal } from '@/components/Reveal'
import BannerArt from '@/components/BannerArt'
import { track } from '@/lib/analytics'

/**
 * Work index — a light, typographic-led banner followed by the same
 * work-led treatment as the home Selected Work section: featured project
 * full width, secondary entry beside its text, real product shots with
 * layered shadows, no mockups and no invented imagery.
 */
export default function WorkPage() {
  const [featured, secondary] = projects
  return (
    <Layout>
      {/* Banner — light, left-aligned headline with a quiet meta row */}
      <section className="relative overflow-hidden px-5 md:px-10" aria-labelledby="work-hero">
        {/* contour field anchored to the top-right corner, clear of the text column */}
        <BannerArt variant="contour" tone="onLight" opacity={0.1} className="right-0 top-0 hidden h-full w-[380px] md:block lg:w-[440px]" />
        <div className="relative mx-auto max-w-[1360px] pb-12 pt-12 md:pb-16 md:pt-20">
          <Reveal>
            <p className="t-meta text-[var(--brand-text)]">Work</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 id="work-hero" className="t-page mt-5 max-w-3xl text-[var(--ink)]">
              Two products, designed and shipped.
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
              Real products in use today, designed and built end to end by one senior designer.
              Each case study covers the problem, the decisions and what shipped.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <dl className="mt-10 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                ['Projects', 'Two, both live'],
                ['Roles', 'Design and build'],
                ['Involvement', 'Direct, start to finish'],
              ].map(([term, def]) => (
                <div key={term}>
                  <dt className="t-meta text-[var(--text-muted)]">{term}</dt>
                  <dd className="mt-1.5 text-sm font-semibold text-[var(--ink)]">{def}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Featured project, large full-width image */}
      <section className="px-5 pb-16 md:px-10 md:pb-24" aria-label="Case studies">
        <div className="mx-auto max-w-[1360px]">
          <Reveal delay={100}>
            <article>
              <Link
                to={`/work/${featured.slug}`}
                className="group block"
                aria-label={`${featured.name} case study`}
                onClick={() => track('Portfolio', { project: featured.slug, where: 'work-index-featured' })}
              >
                <div className="shot shot-hover">
                  <img
                    src={`/work/${featured.shots[0]}.webp`}
                    alt={`${featured.name}, ${featured.tagline}`}
                    width={1920}
                    height={1080}
                    loading="eager"
                    fetchPriority="high"
                    className="aspect-[16/9] w-full object-cover object-top img-fade"
                  />
                </div>
              </Link>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-10">
                <div className="md:col-span-5">
                  <p className="t-meta text-[var(--brand-text)]">{featured.category}</p>
                  <h2 className="t-sec mt-3 text-[var(--ink)]">{featured.name}</h2>
                </div>
                <div className="md:col-span-7">
                  <p className="max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {featured.homeDesc}
                  </p>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
                    {featured.result}.
                  </p>
                  <div className="mt-5 flex flex-wrap items-baseline gap-x-8 gap-y-2">
                    <Link
                      to={`/work/${featured.slug}`}
                      className="u-link text-[15px] font-semibold text-[var(--ink)]"
                      onClick={() => track('Portfolio', { project: featured.slug, where: 'work-index-case-study' })}
                    >
                      Read case study
                    </Link>
                    {featured.liveUrl && (
                      <a
                        href={featured.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-[var(--text-secondary)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:underline"
                        onClick={() => track('Portfolio', { project: featured.slug, where: 'work-index-live-url' })}
                      >
                        View live product
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Secondary project */}
          <Reveal delay={120}>
            <article className="mt-20">
              <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center md:gap-12">
                <Link
                  to={`/work/${secondary.slug}`}
                  className="group block md:col-span-6"
                  aria-label={`${secondary.name} case study`}
                  onClick={() => track('Portfolio', { project: secondary.slug, where: 'work-index-secondary' })}
                >
                  {/* Source shot is wider than 4:3; contain on a neutral plate
                      so edge text is never cropped. */}
                  <div className="shot shot-hover flex aspect-[4/3] w-full items-center justify-center bg-[var(--surface)] p-4 md:p-6">
                    <img
                      src={`/work/${secondary.shots[0]}.webp`}
                      alt={`${secondary.name}, ${secondary.tagline}`}
                      width={2160}
                      height={1350}
                      loading="lazy"
                      className="h-full w-full object-contain object-top img-fade"
                    />
                  </div>
                </Link>
                <div className="md:col-span-6">
                  <p className="t-meta text-[var(--brand-text)]">{secondary.category}</p>
                  <h2 className="t-sec mt-3 text-[var(--ink)]">{secondary.name}</h2>
                  <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {secondary.homeDesc}
                  </p>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--text-muted)]">
                    {secondary.result}.
                  </p>
                  <div className="mt-5 flex flex-wrap items-baseline gap-x-8 gap-y-2">
                    <Link
                      to={`/work/${secondary.slug}`}
                      className="u-link text-[15px] font-semibold text-[var(--ink)]"
                      onClick={() => track('Portfolio', { project: secondary.slug, where: 'work-index-case-study' })}
                    >
                      Read case study
                    </Link>
                    {secondary.liveUrl && (
                      <a
                        href={secondary.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-[var(--text-secondary)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:underline"
                        onClick={() => track('Portfolio', { project: secondary.slug, where: 'work-index-live-url' })}
                      >
                        View live product
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>
    </Layout>
  )
}
