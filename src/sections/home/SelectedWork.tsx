import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import { projects } from '@/data/projects'

/**
 * SELECTED WORK. The two documented case studies as the visual centrepiece —
 * deliberately different compositions per project, one client disclosed honestly.
 */
export default function SelectedWork() {
  const [dawnpulse, frameworkfirst] = projects
  return (
    <section className="px-5 py-20 md:px-10 md:py-32" aria-labelledby="work-heading">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="s-label">Work</p>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <Reveal delay={60} className="md:col-span-6">
            <h2 id="work-heading" className="t-sec text-[var(--ink)]">
              Selected work
            </h2>
          </Reveal>
          <Reveal delay={120} className="md:col-span-6">
            <p className="max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)] md:ml-auto">
              Digital experiences shaped through product thinking, design and implementation. Both projects were
              designed and built for the same client — two products, one ongoing engagement.
            </p>
          </Reveal>
        </div>

        {/* PROJECT 01 — DawnPulse: full-width dark editorial spread */}
        <Reveal className="mt-16 md:mt-24">
          <article aria-label={`${dawnpulse.name} case study`}>
            <Link to={`/work/${dawnpulse.slug}`} className="group block" aria-label={`${dawnpulse.name} case study`}>
              <div className="bg-[var(--bg-dark)] p-4 md:p-8 lg:p-12">
                <div className="frame frame-dark overflow-hidden transition-transform duration-500 group-hover:scale-[1.005]">
                  <img
                    src={`/work/${dawnpulse.shots[0]}.png`}
                    alt={`${dawnpulse.name} — ${dawnpulse.tagline}`}
                    width={1920}
                    height={1080}
                    loading="eager"
                    fetchPriority="high"
                    className="img-fade rounded-[2px]"
                  />
                </div>
              </div>
            </Link>
            <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-4">
                <p className="t-meta text-[var(--brand)]">{dawnpulse.category}</p>
                <h3 className="t-sub mt-3 text-[var(--ink)]">
                  <Link to={`/work/${dawnpulse.slug}`} className="u-link">
                    {dawnpulse.name}
                  </Link>
                </h3>
              </div>
              <div className="md:col-span-5">
                <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">{dawnpulse.homeDesc}</p>
              <p className="mt-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                Brand · UX · Marketing site · Product flows — designed and built by the studio
              </p>
              </div>
              <div className="md:col-span-3 md:text-right">
                <Link to={`/work/${dawnpulse.slug}`} className="u-link inline-block text-sm font-semibold text-[var(--brand)]">
                  Read the case study →
                </Link>
              </div>
            </div>
          </article>
        </Reveal>

        {/* PROJECT 02 — Framework First: asymmetric lavender composition */}
        <Reveal className="mt-20 md:mt-32">
          <article className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10" aria-label={`${frameworkfirst.name} case study`}>
            <div className="flex flex-col justify-end md:col-span-4">
              <p className="t-meta text-[var(--brand)]">{frameworkfirst.category}</p>
              <h3 className="t-sub mt-3 text-[var(--ink)]">
                <Link to={`/work/${frameworkfirst.slug}`} className="u-link">
                  {frameworkfirst.name}
                </Link>
              </h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {frameworkfirst.homeDesc}
              </p>
              <p className="mt-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                Brand · Learning experience · Component library — designed and built by the studio
              </p>
              <Link
                to={`/work/${frameworkfirst.slug}`}
                className="u-link mt-6 inline-block text-sm font-semibold text-[var(--brand)]"
              >
                Read the case study →
              </Link>
            </div>
            <div className="md:col-span-8">
              <Link to={`/work/${frameworkfirst.slug}`} className="group block" aria-label={`${frameworkfirst.name} case study`}>
                <div className="bg-[var(--lavender)] p-4 md:p-8 md:pl-0 lg:p-10 lg:pl-0">
                  <div className="frame overflow-hidden transition-transform duration-500 group-hover:scale-[1.008] md:translate-x-8 lg:translate-x-12">
                    <img
                      src={`/work/${frameworkfirst.shots[0]}.png`}
                      alt={`${frameworkfirst.name} — ${frameworkfirst.tagline}`}
                      width={2160}
                      height={1350}
                      loading="lazy"
                      className="img-fade rounded-[2px]"
                    />
                  </div>
                </div>
              </Link>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
