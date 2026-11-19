import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import { projects } from '@/data/projects'
import { track } from '@/lib/analytics'

/**
 * 02 — SELECTED WORK. Work-led grid: DawnPulse featured at full width, real
 * product screenshots with layered shadows and no device frames. Framework
 * First is the strong secondary entry. Category eyebrow, name, one-line value
 * statement, prominent case-study link, subtler live-product link.
 */
export default function SelectedWork() {
  const [featured, secondary] = projects
  return (
    <section className="px-5 py-16 md:px-10 md:py-28" aria-labelledby="selected-work-heading">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="selected-work-heading" className="t-sec max-w-2xl text-[var(--ink)]">
              Selected work.
            </h2>
            <Link to="/work" className="u-link text-sm font-semibold text-[var(--brand-text)]">
              All work
            </Link>
          </div>
        </Reveal>

        {/* Featured project, large full-width image */}
        <Reveal delay={100}>
          <article className="mt-12">
            <Link
              to={`/work/${featured.slug}`}
              className="group block"
              aria-label={`${featured.name} case study`}
              onClick={() => track('Portfolio', { project: featured.slug, where: 'home-featured' })}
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
                <h3 className="t-sec mt-3 text-[var(--ink)]">{featured.name}</h3>
              </div>
              <div className="md:col-span-7">
                <p className="max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  {featured.homeDesc}
                </p>
                <div className="mt-5 flex flex-wrap items-baseline gap-x-8 gap-y-2">
                  <Link
                    to={`/work/${featured.slug}`}
                    className="u-link text-[15px] font-semibold text-[var(--ink)]"
                    onClick={() => track('Portfolio', { project: featured.slug, where: 'home-case-study' })}
                  >
                    Read case study
                  </Link>
                  {featured.liveUrl && (
                    <a
                      href={featured.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-[var(--text-secondary)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:underline"
                      onClick={() => track('Portfolio', { project: featured.slug, where: 'home-live-url' })}
                    >
                      View live product
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Strong secondary project */}
        <Reveal delay={120}>
          <article className="mt-20 border-t border-[var(--border)] pt-14">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center md:gap-12">
              <Link
                to={`/work/${secondary.slug}`}
                className="group block md:col-span-6"
                aria-label={`${secondary.name} case study`}
                onClick={() => track('Portfolio', { project: secondary.slug, where: 'home-secondary' })}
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
                <h3 className="t-sec mt-3 text-[var(--ink)]">{secondary.name}</h3>
                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  {secondary.homeDesc}
                </p>
                <div className="mt-5 flex flex-wrap items-baseline gap-x-8 gap-y-2">
                  <Link
                    to={`/work/${secondary.slug}`}
                    className="u-link text-[15px] font-semibold text-[var(--ink)]"
                    onClick={() => track('Portfolio', { project: secondary.slug, where: 'home-case-study' })}
                  >
                    Read case study
                  </Link>
                  {secondary.liveUrl && (
                    <a
                      href={secondary.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-[var(--text-secondary)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:underline"
                      onClick={() => track('Portfolio', { project: secondary.slug, where: 'home-live-url' })}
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
  )
}
