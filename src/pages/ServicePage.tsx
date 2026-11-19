import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { CircleAlert, CircleCheck } from 'lucide-react'
import Layout from '@/sections/Layout'
import { services } from '@/data/services'
import { Reveal } from '@/components/Reveal'
import BannerArt from '@/components/BannerArt'
import { track } from '@/lib/analytics'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

/**
 * Service detail — a sales page, not an information page:
 * hero → problems → what I solve → who this is for → process →
 * deliverables → relevant work → FAQ → CTA.
 */
export default function ServicePage() {
  const { slug } = useParams()
  const s = services.find((x) => x.slug === slug)

  useEffect(() => {
    if (s) track('Service view', { service: s.slug })
  }, [s])

  if (!s) return <Navigate to="/services" replace />

  return (
    <Layout>
      {/* 1 — HERO: light typographic banner. Category eyebrow, benefit-led
          headline, short explanation, one action. */}
      <section className="relative overflow-hidden px-5 md:px-10" aria-labelledby="svc-detail-hero">
        {/* diagonal stripe field anchored top-right, clear of the text column */}
        <BannerArt variant="stripes" tone="onLight" opacity={0.13} className="right-0 top-0 hidden h-[260px] w-[400px] md:block" />
        <div className="relative mx-auto max-w-[1360px] pb-12 pt-12 md:pb-16 md:pt-20">
          <Reveal>
            <p className="t-meta text-[var(--brand-text)]">{s.title}</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 id="svc-detail-hero" className="t-page mt-5 max-w-3xl text-[var(--ink)]">{s.hero}</h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">{s.sub}</p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-9">
              <Link to="/contact" className="btn" onClick={() => track('CTA', { type: 'primary', location: 'service' })}>
                {s.cta}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2 — CLIENT PROBLEM + WHAT I SOLVE */}
      <section className="border-t border-[var(--border)] px-5 py-14 md:px-10 md:py-20" aria-label="Problems and solutions">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          <Reveal>
            <div>
              <h2 className="t-meta text-[var(--brand-text)]">The problem</h2>
              <ul className="mt-6 space-y-4">
                {s.problems.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-3 border-b border-[var(--border)] pb-4 text-lg font-semibold tracking-[-0.01em] text-[var(--ink)]"
                  >
                    <CircleAlert className="mt-1 size-5 shrink-0 text-[var(--brand-text)]" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div>
              <h2 className="t-meta text-[var(--brand-text)]">What I do about it</h2>
              <ul className="mt-6 space-y-4">
                {s.solve.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-3 border-b border-[var(--border)] pb-4 text-lg font-semibold tracking-[-0.01em] text-[var(--ink)]"
                  >
                    <CircleCheck className="mt-1 size-5 shrink-0 text-[var(--brand-text)]" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3 — WHO THIS IS FOR: hairline rows on a deep-forest band */}
      <section className="bg-[var(--bg-dark)] px-5 py-14 text-[var(--on-dark)] md:px-10 md:py-20" aria-labelledby="svc-who">
        <div className="mx-auto max-w-[1360px]">
          <Reveal>
            <h2 id="svc-who" className="t-sec max-w-2xl text-[#e6f4ee]">
              Who this is for.
            </h2>
          </Reveal>
          <div className="mt-10 border-t border-[var(--on-dark-line)]">
            {s.whoFor.map((w, i) => (
              <Reveal key={w} delay={i * 60} className="border-b border-[var(--on-dark-line)]">
                <p className="max-w-3xl py-7 text-lg font-semibold leading-snug tracking-[-0.01em]">{w}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4 — HOW THE ENGAGEMENT WORKS + DELIVERABLES */}
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="svc-engagement">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-7">
            <Reveal>
              <h2 id="svc-engagement" className="t-sec max-w-xl text-[var(--ink)]">
                How the engagement works.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">{s.engagement}</p>
            </Reveal>
          </div>
          <aside className="md:col-span-5">
            <Reveal delay={100}>
              <div className="rounded-[var(--r-xl)] bg-[var(--pale)] p-7">
                <p className="t-meta text-[var(--brand-text)]">Deliverables</p>
                <ul className="mt-4 space-y-2 text-sm font-semibold text-[var(--ink)]">
                  {s.deliverables.map((d) => (
                    <li key={d}>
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
              <h2 id="sp-faq" className="t-sec text-[var(--ink)]">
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
