import { Link, Navigate, useParams } from 'react-router'
import Layout from '@/sections/Layout'
import { services } from '@/data/services'
import { projects } from '@/data/projects'
import { Reveal } from '@/components/Reveal'
import MeshBackground from '@/components/MeshBackground'

/** Step chain — a simple visual: STEP → STEP → STEP. */
function Chain({ steps, dark = false }: { steps: string[]; dark?: boolean }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-3 gap-y-2" aria-label="Process">
      {steps.map((step, i) => (
        <li key={step} className="flex items-center gap-3">
          <span
            className={`t-meta border px-3 py-1.5 ${
              dark
                ? 'border-[var(--on-dark-line)] text-[var(--on-dark)]'
                : 'border-[var(--border-strong)] text-[var(--ink)]'
            }`}
          >
            {step}
          </span>
          {i < steps.length - 1 && (
            <span className={dark ? 'text-[var(--brand-on-dark)]' : 'text-[var(--brand)]'} aria-hidden>
              →
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}

/**
 * Service detail — a sales page, not an information page:
 * hero → problems → what I solve → who this is for → process →
 * deliverables → relevant work → FAQ → CTA.
 */
export default function ServicePage() {
  const { slug } = useParams()
  const s = services.find((x) => x.slug === slug)
  if (!s) return <Navigate to="/services" replace />

  return (
    <Layout>
      {/* 1 — HERO: what I do, who it's for, what to do next */}
      <section className="relative px-5 text-[var(--on-dark)] md:px-10">
        <MeshBackground />
        <div className="relative mx-auto max-w-[1440px] pb-14 pt-16 md:pb-20 md:pt-24">
          <Reveal>
            <nav className="t-meta text-[var(--on-dark-dim)]" aria-label="Breadcrumb">
              <ol className="flex items-center">
                <li>
                  <Link to="/services" className="u-link text-[var(--brand-on-dark)]">
                    Services
                  </Link>
                </li>
                <li aria-hidden>
                  <span className="mx-2">/</span>
                </li>
                <li aria-current="page">{s.title}</li>
              </ol>
            </nav>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="t-page mt-5 max-w-3xl">{s.hero}</h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lede mt-6 max-w-2xl text-[var(--on-dark-dim)]">{s.sub}</p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/contact" className="btn">
                {s.cta} →
              </Link>
              <Chain steps={s.chain} dark />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2 — CLIENT PROBLEM + WHAT I SOLVE */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="sp-problems">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          <Reveal>
            <div>
              <h2 id="sp-problems" className="s-label">
                The problems this solves
              </h2>
              <ul className="mt-8 space-y-4">
                {s.problems.map((p) => (
                  <li
                    key={p}
                    className="flex items-baseline gap-3 border-b border-[var(--border)] pb-4 text-lg font-bold tracking-[-0.01em] text-[var(--ink)]"
                  >
                    <span className="text-[var(--brand)]" aria-hidden>
                      ×
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div>
              <h2 className="s-label">What I solve</h2>
              <ul className="mt-8 space-y-4">
                {s.solve.map((p) => (
                  <li
                    key={p}
                    className="flex items-baseline gap-3 border-b border-[var(--border)] pb-4 text-lg font-bold tracking-[-0.01em] text-[var(--ink)]"
                  >
                    <span className="text-[var(--brand)]" aria-hidden>
                      ✓
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="u-link mt-8 inline-block text-sm font-bold text-[var(--brand)]">
                {s.cta} →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3 — WHO THIS IS FOR */}
      <section className="bg-[var(--bg-dark)] px-5 py-14 text-[var(--on-dark)] md:px-10 md:py-20" aria-labelledby="sp-who">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <h2 id="sp-who" className="s-label !text-[var(--brand-on-dark)]">
              Who this is for
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-px bg-[var(--on-dark-dim)]/25 md:grid-cols-3">
            {s.whoFor.map((w, i) => (
              <Reveal key={w} delay={i * 60} className="bg-[var(--bg-dark)] p-7">
                <h3 className="text-base font-extrabold leading-snug tracking-[-0.01em]">{w}</h3>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120}>
            <p className="mt-8 max-w-2xl text-sm leading-relaxed text-[var(--on-dark-dim)]">
              Not sure this is the right starting point?{' '}
              <Link to="/contact" className="u-link font-bold text-[var(--on-dark)]">
                Tell me what you’re working on →
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      {/* 4 — HOW THE ENGAGEMENT WORKS + DELIVERABLES */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="sp-process">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-7">
            <Reveal>
              <h2 id="sp-process" className="s-label">
                How the engagement works
              </h2>
            </Reveal>
            <Reveal delay={60}>
              <div className="mt-8">
                <Chain steps={s.process} />
              </div>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">{s.engagement}</p>
            </Reveal>
          </div>
          <aside className="md:col-span-5">
            <Reveal delay={100}>
              <div className="border border-[var(--border)] bg-[var(--surface)] p-7">
                <h2 className="t-meta text-[var(--text-muted)]">Deliverables</h2>
                <ul className="mt-4 space-y-2 text-sm font-semibold text-[var(--ink)]">
                  {s.deliverables.map((d) => (
                    <li key={d} className="border-b border-[var(--border)] pb-2 last:border-0">
                      {d}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="btn mt-8 w-full justify-center">
                  {s.cta} →
                </Link>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* 5 — RELEVANT WORK (genuine projects only) */}
      <section className="border-t border-[var(--border)] px-5 py-14 md:px-10 md:py-20" aria-labelledby="sp-work">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <h2 id="sp-work" className="s-label">
              Relevant work
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <Link to={`/work/${p.slug}`} className="group block">
                  <div className="frame overflow-hidden">
                    <img
                      src={`/work/${p.shots[0]}.png`}
                      alt={`${p.name} — ${p.category}`}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </div>
                  <p className="t-meta mt-4 text-[var(--text-muted)]">{p.category}</p>
                  <h3 className="mt-1.5 text-lg font-extrabold tracking-[-0.01em] text-[var(--ink)] transition-colors group-hover:text-[var(--brand)]">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {p.tagline}. {p.result}.
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6 — FAQ */}
      <section className="border-t border-[var(--border)] px-5 py-14 md:px-10 md:py-20" aria-labelledby="sp-faq">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <h2 id="sp-faq" className="t-sec text-[var(--ink)]">
                Questions, answered
              </h2>
            </Reveal>
            <Reveal delay={60}>
              <Link to="/faq" className="u-link mt-5 inline-block text-sm font-bold text-[var(--brand)]">
                All questions →
              </Link>
            </Reveal>
          </div>
          <div className="space-y-8 md:col-span-8">
            {s.faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 60}>
                <div className="border-b border-[var(--border)] pb-8">
                  <h3 className="text-lg font-extrabold tracking-[-0.01em] text-[var(--ink)]">{f.q}</h3>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">{f.a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7 — FINAL CTA */}
      <section className="bg-[var(--bg-dark)] px-5 py-16 text-[var(--on-dark)] md:px-10 md:py-24" aria-labelledby="sp-cta">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <h2 id="sp-cta" className="t-hero-sm max-w-2xl">
              {s.finalCta} <span className="text-[var(--brand-on-dark)]">→</span>
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="t-lede mt-6 max-w-xl text-[var(--on-dark-dim)]">
              A short conversation about what you’re building and what’s not working — then an honest read on the
              right next step.
            </p>
          </Reveal>
          <Reveal delay={140}>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link to="/contact" className="btn">
                {s.cta} →
              </Link>
              <Link to="/services" className="u-link text-sm font-bold text-[var(--on-dark)]">
                All services →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  )
}
