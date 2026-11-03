import { Link, Navigate, useParams } from 'react-router'
import Layout from '@/sections/Layout'
import { services } from '@/data/services'
import { projects } from '@/data/projects'
import { Reveal } from '@/components/Reveal'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import MeshBackground from '@/components/MeshBackground'

/** map each service slug to its banner artwork (legacy slugs fold to canonical) */
const bannerFor = (slug: string): string =>
  slug === 'ai-product-design' ? 'ai-ml-experience'
  : slug === 'websites-and-brand-design' ? 'website-design-development'
  : slug

/** Process line — quiet text, no decorative chips. */
function ProcessLine({ steps, dark = false }: { steps: string[]; dark?: boolean }) {
  return (
    <p className={`t-meta ${dark ? 'text-[var(--on-dark-dim)]' : 'text-[var(--text-muted)]'}`}>
      {steps.join('  ·  ')}
    </p>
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
      <section className="relative overflow-hidden px-5 text-[var(--on-dark)] md:px-10">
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
            src={`/banners/${bannerFor(s.slug)}.webp`}
            alt=""
            width="1920"
            height="1088"
            loading="eager"
            className="h-full w-full object-cover object-center opacity-80"
          />
        </div>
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
                    className="flex items-baseline gap-3 border-b border-[var(--border)] pb-4 text-lg font-semibold tracking-[-0.01em] text-[var(--ink)]"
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
                    className="flex items-baseline gap-3 border-b border-[var(--border)] pb-4 text-lg font-semibold tracking-[-0.01em] text-[var(--ink)]"
                  >
                    <span className="text-[var(--brand)]" aria-hidden>
                      ✓
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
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
                <h3 className="text-base font-semibold leading-snug tracking-[-0.01em]">{w}</h3>
              </Reveal>
            ))}
          </div>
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
                <ProcessLine steps={s.process} />
              </div>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-8 max-w-xl text-base text-[var(--text-secondary)]">{s.engagement}</p>
            </Reveal>
            {s.slug === 'ux-design-audit' && (
              <Reveal delay={160}>
                <p className="mt-6 max-w-xl text-base text-[var(--text-secondary)]">
                  Want a rough number first?{' '}
                  <Link to="/tools" className="u-link font-semibold text-[var(--brand)]">
                    Estimate what workflow friction costs each month →
                  </Link>
                </p>
              </Reveal>
            )}
          </div>
          <aside className="md:col-span-5">
            <Reveal delay={100}>
              <div className="rounded-[var(--r-xl)] border border-[var(--border)] bg-[var(--surface)] p-7">
                <h2 className="t-meta text-[var(--text-muted)]">Deliverables</h2>
                <ul className="mt-4 space-y-2 text-sm font-semibold text-[var(--ink)]">
                  {s.deliverables.map((d) => (
                    <li key={d} className="border-b border-[var(--border)] pb-2 last:border-0">
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* 5 — RELEVANT WORK (genuine projects only; omitted on Website Design per master brief §12) */}
      {s.slug !== 'website-design-development' && (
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
                      src={`/work/${p.shots[0]}.webp`}
                      alt={`${p.name} — ${p.category}`}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </div>
                  <p className="t-meta mt-4 text-[var(--text-muted)]">{p.category}</p>
                  <h3 className="mt-1.5 text-lg font-semibold tracking-[-0.01em] text-[var(--ink)] transition-colors group-hover:text-[var(--brand)]">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {p.tagline}. {p.result}.
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* 6 — FAQ */}
      <section className="border-t border-[var(--border)] px-5 py-14 md:px-10 md:py-20" aria-labelledby="sp-faq">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <h2 id="sp-faq" className="t-sec text-[var(--ink)]">
                Questions, answered
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-8">
            <Reveal>
              <Accordion type="single" collapsible className="border-t border-[var(--border)]">
                {s.faqs.map((f, i) => (
                  <AccordionItem key={f.q} value={`faq-${i}`} className="border-[var(--border)]">
                    <AccordionTrigger className="py-6 text-left hover:no-underline">
                      <span className="pr-6 text-lg font-semibold tracking-[-0.01em] text-[var(--ink)]">{f.q}</span>
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="max-w-2xl pb-3 text-base text-[var(--text-secondary)]">{f.a}</p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6.5 — Related tool */}
      {s.toolNote && (
        <section className="px-5 pb-14 md:px-10 md:pb-20" aria-labelledby="sp-tool">
          <div className="mx-auto max-w-[1440px]">
            <Reveal>
              <div className="border border-[var(--border)] p-7 md:p-10">
                <h2 id="sp-tool" className="text-lg font-semibold tracking-[-0.01em] text-[var(--ink)]">
                  {s.toolNote.heading}
                </h2>
                <p className="mt-3 max-w-2xl text-base text-[var(--text-secondary)]">
                  {s.toolNote.body}
                </p>
                <Link
                  to={s.toolNote.to}
                  className="mt-5 inline-block font-semibold text-[var(--brand)] underline-offset-4 hover:underline"
                >
                  {s.toolNote.label}
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* 7 — CLOSING CTA */}
      <section className="bg-[var(--bg-dark)] px-5 py-16 text-[var(--on-dark)] md:px-10 md:py-20" aria-labelledby="sp-cta">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <Reveal>
            <h2 id="sp-cta" className="t-sec max-w-xl">
              {s.finalCta}
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
              Tell me about the product and what’s not working. If it’s a fit, you get a written scope
              with deliverables, timeline and price before anything starts.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <Link to="/contact" className="btn shrink-0">
              {s.cta} →
            </Link>
          </Reveal>
        </div>
      </section>

    </Layout>
  )
}
