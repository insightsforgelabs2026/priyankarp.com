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
  return (
    <Layout>
      {/* HERO — what I do, who it's for, what to do next */}
      <section className="relative px-5 text-[var(--on-dark)] md:px-10" aria-labelledby="svc-hero">
        <MeshBackground />
        <div className="relative mx-auto max-w-[1440px] pb-14 pt-16 md:pb-20 md:pt-24">
          <Reveal>
            <p className="t-meta text-[var(--on-dark-dim)]">
              <span className="text-[var(--brand-on-dark)]">Services</span>
            </p>
          </Reveal>
          <Reveal delay={60}>
            <h1 id="svc-hero" className="t-page mt-8 max-w-3xl">
              Design services for products that need to work.
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="t-lede mt-6 max-w-2xl text-[var(--on-dark-dim)]">
              I help companies solve product, UX, AI and brand problems—from identifying what is wrong to designing
              what comes next.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/contact" className="btn">
                Start a Project →
              </Link>
              <Link
                to="/services/ux-design-audit"
                className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-[var(--on-dark-line)] px-6 py-3 text-[0.92rem] font-bold text-[var(--on-dark)] transition-colors hover:border-[var(--on-dark)] hover:bg-white/5 active:translate-y-px"
              >
                Request a UX Audit →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHAT PROBLEM ARE YOU TRYING TO SOLVE? — six service blocks */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="svc-list-heading">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <h2 id="svc-list-heading" className="t-sec max-w-2xl text-[var(--ink)]">
              What problem are you trying to solve?
            </h2>
          </Reveal>
          <ol className="mt-12 border-t border-[var(--border)]">
            {services.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 40} className="border-b border-[var(--border)]">
                <article className="grid grid-cols-1 gap-4 py-10 md:grid-cols-12 md:items-start md:gap-8">
                  <h3 className="text-lg font-extrabold uppercase tracking-[0.04em] text-[var(--ink)] md:col-span-3">
                    {s.title}
                  </h3>
                  <p className="t-sub text-[var(--ink)] md:col-span-5">{s.tagline}</p>
                  <div className="md:col-span-4 md:text-right">
                    <Link
                      to={`/services/${s.slug}`}
                      className="u-link text-sm font-bold text-[var(--brand)]"
                      aria-label={`Explore ${s.title}`}
                    >
                      Explore {s.title} →
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* NOT SURE WHAT YOU NEED? */}
      <section className="bg-[var(--bg-dark)] px-5 py-14 text-[var(--on-dark)] md:px-10 md:py-20" aria-labelledby="svc-unsure">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <Reveal>
              <h2 id="svc-unsure" className="t-sec max-w-xl">
                Not sure what you need?
              </h2>
            </Reveal>
            <Reveal delay={60}>
              <p className="t-lede mt-5 max-w-xl text-[var(--on-dark-dim)]">
                Tell me what you’re building, what’s not working and where you’re stuck. I’ll help identify the right
                starting point.
              </p>
            </Reveal>
          </div>
          <Reveal delay={100} className="md:col-span-4 md:text-right">
            <Link to="/contact" className="btn">
              Talk About Your Project →
            </Link>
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
            <ol className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2" aria-label="Problem to solution path">
              {['Problem', 'Audit', 'Design', 'Validate', 'Build'].map((step, i, arr) => (
                <li key={step} className="flex items-center gap-3">
                  <span className="t-meta border border-[var(--border-strong)] px-3 py-1.5 text-[var(--ink)]">
                    {step}
                  </span>
                  {i < arr.length - 1 && (
                    <span className="text-[var(--brand)]" aria-hidden>
                      →
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
              Start with an audit, move into design, or bring me in as an ongoing design partner.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[var(--bg-dark)] px-5 py-16 text-[var(--on-dark)] md:px-10 md:py-24" aria-labelledby="svc-cta">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <h2 id="svc-cta" className="t-hero-sm max-w-2xl">
              Have a product problem?
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="t-lede mt-6 max-w-xl text-[var(--on-dark-dim)]">
              Let’s understand the problem before jumping into the solution.
            </p>
          </Reveal>
          <Reveal delay={140}>
            <Link to="/contact" className="btn mt-9">
              Start a Project →
            </Link>
          </Reveal>
        </div>
      </section>
    </Layout>
  )
}
