import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import { services } from '@/data/services'
import { Reveal } from '@/components/Reveal'
import MeshBackground from '@/components/MeshBackground'

/**
 * Services — a landing page that routes visitors to the six service pages.
 * Hero → "What problem are you trying to solve?" → Not sure? →
 * From problem to solution → Final CTA.
 */
export default function ServicesPage() {
  const core = ['product-design', 'website-design-development', 'ai-ml-experience', 'ux-design-audit']
  const order = (slug: string) => {
    const i = core.indexOf(slug)
    return i === -1 ? core.length : i
  }
  return (
    <Layout>
      {/* HERO — what I do, who it's for, what to do next */}
      <section className="relative overflow-hidden px-5 text-[var(--on-dark)] md:px-10" aria-labelledby="svc-hero">
        <MeshBackground />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] lg:block"
          style={{
            WebkitMaskImage: 'linear-gradient(to left, black 55%, transparent 100%)',
            maskImage: 'linear-gradient(to left, black 55%, transparent 100%)',
          }}
        >
          <img
            src="/banners/services.webp"
            alt=""
            width="1920"
            height="1088"
            loading="eager"
            className="h-full w-full object-cover object-center opacity-80"
          />
        </div>
        <div className="relative mx-auto max-w-[1440px] pb-14 pt-16 md:pb-20 md:pt-24">
          <Reveal>
            <p className="t-meta text-[var(--on-dark-dim)]">
              <span className="text-[var(--brand-on-dark)]">Services</span>
            </p>
          </Reveal>
          <Reveal delay={60}>
            <h1 id="svc-hero" className="t-page mt-8 max-w-3xl">
              Design for complex products — and the websites that sell them.
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="t-lede mt-6 max-w-2xl text-[var(--on-dark-dim)]">
              From improving existing products to building new digital experiences, I help teams make complex ideas easier to
              understand, use and deliver.
            </p>
          </Reveal>
        </div>
      </section>

      {/* WHAT PROBLEM ARE YOU TRYING TO SOLVE? — focused offers first, supporting capabilities second */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="svc-list-heading">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <h2 id="svc-list-heading" className="t-sec max-w-2xl text-[var(--ink)]">
              What problem are you trying to solve?
            </h2>
          </Reveal>
          <ol className="mt-12 border-t border-[var(--border)]">
            {[...services]
              .sort((a, b) => order(a.slug) - order(b.slug))
              .map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 40} className="border-b border-[var(--border)]">
                <article className="grid grid-cols-1 gap-4 py-10 md:grid-cols-12 md:items-start md:gap-8">
                  <h3 className="text-lg font-semibold uppercase tracking-[0.04em] text-[var(--ink)] md:col-span-3">
                    {s.title}
                  </h3>
                  <p className="t-sub text-[var(--ink)] md:col-span-5">{s.tagline}</p>
                  <div className="md:col-span-4 md:text-right">
                    <Link
                      to={`/services/${s.slug}`}
                      className="u-link text-sm font-semibold text-[var(--brand)]"
                      aria-label={`Explore ${s.title}`}
                    >
                      Explore {s.title} →
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={120}>
            <p className="t-meta mt-8 text-[var(--text-muted)]">
              Core offers: Product Design · AI Product Design · Websites & Brand Design · UX Design & Audit —
              branding and design systems support them as part of an engagement.
            </p>
          </Reveal>
        </div>
      </section>


      {/* FROM PROBLEM TO SOLUTION */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="svc-path">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <h2 id="svc-path" className="t-sec max-w-2xl text-[var(--ink)]">
              From problem to solution.
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <p className="t-meta mt-8 text-[var(--text-muted)]">Problem · Audit · Design · Validate · Build</p>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-8 max-w-2xl text-base text-[var(--text-secondary)]">
              Start with an audit, move into design, or bring me in as an ongoing design partner.
            </p>
          </Reveal>
        </div>
      </section>

    </Layout>
  )
}
