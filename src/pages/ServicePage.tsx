import { Link, Navigate, useParams } from 'react-router'
import Layout from '@/sections/Layout'
import { services } from '@/data/services'
import { Reveal } from '@/components/Reveal'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import SectionTag from '@/components/SectionTag'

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
      {/* 1 — HERO: compact editorial lead. What I do, who it's for, what to do next */}
      <section className="px-5 md:px-10">
        <div className="mx-auto max-w-[1360px] pb-14 pt-16 md:pb-20 md:pt-24">
          <Reveal>
            <nav className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]" aria-label="Breadcrumb">
              <ol className="flex items-center">
                <li>
                  <Link to="/services" className="u-link text-[var(--brand-text)]">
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
            <h1 className="t-page mt-5 max-w-3xl text-[var(--ink)]">{s.hero}</h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lede mt-6 max-w-2xl text-[var(--text-secondary)]">{s.sub}</p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-9">
              <Link to="/contact" className="btn">
                {s.cta}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2 — CLIENT PROBLEM + WHAT I SOLVE */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-label="Problems and solutions">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          <Reveal>
            <div>
              <SectionTag label="The problem" />
              <ul className="mt-8 space-y-4">
                {s.problems.map((p) => (
                  <li
                    key={p}
                    className="flex items-baseline gap-3 border-b border-[var(--border)] pb-4 text-lg font-semibold tracking-[-0.01em] text-[var(--ink)]"
                  >
                    <span className="text-[var(--brand-text)]" aria-hidden>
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
              <SectionTag label="What I solve" />
              <ul className="mt-8 space-y-4">
                {s.solve.map((p) => (
                  <li
                    key={p}
                    className="flex items-baseline gap-3 border-b border-[var(--border)] pb-4 text-lg font-semibold tracking-[-0.01em] text-[var(--ink)]"
                  >
                    <span className="text-[var(--brand-text)]" aria-hidden>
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

      {/* 3 — WHO THIS IS FOR: hairline rows on a deep-forest band */}
      <section className="bg-[var(--bg-dark)] px-5 py-14 text-[var(--on-dark)] md:px-10 md:py-20" aria-label="Who this is for">
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <SectionTag onDark label="Who this is for" className="max-w-md" />
          </Reveal>
          <div className="mt-10 border-t border-[var(--on-dark-line)]">
            {s.whoFor.map((w, i) => (
              <Reveal key={w} delay={i * 60} className="border-b border-[var(--on-dark-line)]">
                <div className="grid grid-cols-1 gap-2 py-7 md:grid-cols-12 md:items-baseline md:gap-8">
                  <span aria-hidden className="text-sm font-semibold tracking-[0.12em] text-[var(--brand-on-dark)] md:col-span-2">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-lg font-semibold leading-snug tracking-[-0.01em] md:col-span-10">{w}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4 — HOW THE ENGAGEMENT WORKS + DELIVERABLES */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-label="Engagement and deliverables">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-7">
            <Reveal delay={60}>
              <SectionTag label="The engagement" className="max-w-md" />
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-8 max-w-xl text-base text-[var(--text-secondary)]">{s.engagement}</p>
            </Reveal>
          </div>
          <aside className="md:col-span-5">
            <Reveal delay={100}>
              <div className="rounded-[var(--r-xl)] bg-[var(--pale)] p-7">
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">Deliverables</p>
                <ul className="mt-4 space-y-2 text-sm font-semibold text-[var(--ink)]">
                  {s.deliverables.map((d) => (
                    <li key={d} className="border-b border-[var(--border-strong)]/40 pb-2 last:border-0">
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* 6 — FAQ */}
      <section className="border-t border-[var(--border)] px-5 py-14 md:px-10 md:py-20" aria-labelledby="sp-faq">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <SectionTag label="FAQ" />
              <h2 id="sp-faq" className="t-sec mt-6 text-[var(--ink)]">
                Questions, answered
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-8">
            <Reveal>
              <Accordion type="single" collapsible className="border-t">
                {s.faqs.map((f, i) => (
                  <AccordionItem key={f.q} value={`faq-${i}`}>
                    <AccordionTrigger className="py-6 text-left hover:no-underline">
                      <span className="pr-6 text-lg font-semibold tracking-[-0.01em]">{f.q}</span>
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


      {/* 7 — CLOSING CTA is handled by the shared Next Step section in Layout */}

    </Layout>
  )
}
