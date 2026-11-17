import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import { services } from '@/data/services'
import { Reveal } from '@/components/Reveal'
import MeshBackground from '@/components/MeshBackground'
import PageBanner from '@/components/PageBanner'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

/** Diagnostic first (recommended starting point), then Product Design,
 *  UX Audit, Websites. One CTA per service block; FAQ at the bottom (5 max). */
const ORDER = ['ux-diagnostic', 'product-design', 'ux-design-audit', 'website-design-development']
const ANCHOR: Record<string, string> = {
  'ux-diagnostic': 'diagnostic',
  'product-design': 'product-design',
  'ux-design-audit': 'ux-audit',
  'website-design-development': 'websites',
}

const faqs = [
  {
    q: 'Where should we start?',
    a: 'Usually with the 2-Week UX Diagnostic. It finds what is actually wrong before anyone spends money fixing it, and the roadmap stands on its own whether or not we work together afterwards.',
  },
  {
    q: 'How is the diagnostic different from the UX audit?',
    a: 'The diagnostic is the fixed two-week format: agreed workflows, a defined timeline and a roadmap at the end. The broader audit covers larger products or ongoing review needs and is scoped accordingly.',
  },
  {
    q: 'What do you need from us?',
    a: 'Access to the product (a demo account is enough), a short call to agree the workflows in scope, and one stakeholder available for the walkthrough at the end.',
  },
  {
    q: 'Do you only design, or also build?',
    a: 'Both, where it helps. Frontend development supports the product and website work. If you have an engineering team, the deliverable is design they can build from directly.',
  },
  {
    q: 'How does an engagement begin?',
    a: 'With a conversation, not a proposal template. You describe the problem, you get an honest read on fit, and if it fits, a written scope with deliverables, timeline and commercials before anything starts.',
  },
]

export default function ServicesPage() {
  const ordered = ORDER.map((slug) => services.find((s) => s.slug === slug)!).filter(Boolean)
  return (
    <Layout>
      {/* HERO */}
      <section className="relative overflow-hidden px-5 text-[var(--on-dark)] md:px-10" aria-labelledby="svc-hero">
        <MeshBackground />
        <PageBanner name="services" />
        <div className="relative mx-auto max-w-[1360px] pb-14 pt-16 md:pb-20 md:pt-24">
          <Reveal>
            <p className="t-meta text-[var(--on-dark-dim)]">
              <span className="text-[var(--brand-on-dark)]">Services</span>
            </p>
          </Reveal>
          <Reveal delay={60}>
            <h1 id="svc-hero" className="t-page mt-8 max-w-3xl">
              Design support for your next stage of growth.
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="t-lede mt-6 max-w-2xl text-[var(--on-dark-dim)]">
              Most clients start with the 2-Week UX Diagnostic, a fixed-scope read on
              what to fix first. From there, product design, a broader UX audit or a
              new website, scoped around your stage and team.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SERVICE BLOCKS — diagnostic first, marked recommended */}
      {ordered.map((s, idx) => (
        <section
          key={s.slug}
          id={ANCHOR[s.slug]}
          className={`scroll-mt-24 px-5 py-14 md:px-10 md:py-20 ${idx % 2 === 1 ? 'border-t border-[var(--border)]' : ''}`}
          aria-labelledby={`svc-${ANCHOR[s.slug]}`}
        >
          <div className="mx-auto max-w-[1360px]">
            <Reveal>
              <div className="flex flex-wrap items-center gap-4">
                <h2 id={`svc-${ANCHOR[s.slug]}`} className="t-sec text-[var(--ink)]">
                  {s.title}
                </h2>
                {s.slug === 'ux-diagnostic' && (
                  <span className="rounded-full border border-[var(--brand)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--brand)]">
                    Recommended start
                  </span>
                )}
              </div>
            </Reveal>
            <Reveal delay={60}>
              <p className="mt-4 max-w-2xl text-lg font-semibold tracking-[-0.01em] text-[var(--ink)]">{s.tagline}</p>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">{s.sub}</p>
            </Reveal>

            <Reveal delay={90}>
              <p className="mt-6">
                <Link to={`/services/${s.slug}`} className="u-link text-sm font-semibold text-[var(--brand)]">
                  Explore {s.title}
                </Link>
              </p>
            </Reveal>
            <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
              <div className="md:col-span-7">
                <Reveal>
                  <h3 className="s-label">What you get</h3>
                  <ul className="mt-6 space-y-2.5">
                    {s.deliverables.map((d) => (
                      <li key={d} className="border-b border-[var(--border)] pb-2.5 text-[15px] font-semibold text-[var(--ink)]">
                        {d}
                      </li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal delay={80}>
                  <h3 className="s-label mt-10">Who this is for</h3>
                  <ul className="mt-6 space-y-3">
                    {s.whoFor.map((w) => (
                      <li key={w} className="max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
                        {w}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
              <div className="md:col-span-5">
                <Reveal delay={100}>
                  <div className="rounded-[var(--r-xl)] border border-[var(--border)] bg-[var(--surface)] p-7">
                    <h3 className="t-meta text-[var(--text-muted)]">How it runs</h3>
                    <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">{s.engagement}</p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* FAQ — maximum 5 questions, only on this page */}
      <section className="border-t border-[var(--border)] px-5 py-14 md:px-10 md:py-20" aria-labelledby="svc-faq">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <h2 id="svc-faq" className="t-sec text-[var(--ink)]">
                Questions, answered
              </h2>
            </Reveal>
            <Reveal delay={60}>
              <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-[var(--text-secondary)]">
                Anything else, ask directly through the contact form. I reply personally.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-8">
            <Reveal>
              <Accordion type="single" collapsible className="border-t">
                {faqs.map((f, i) => (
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
    </Layout>
  )
}
