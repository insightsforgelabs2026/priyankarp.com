import Layout from '@/sections/Layout'
import { CONTACT_EMAIL } from '@/lib/site'
import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import BannerArt from '@/components/BannerArt'
import EnquiryForm from '@/components/EnquiryForm'
import Faq from '@/sections/home/Faq'

/** Contact — the enquiry form. Accessible, validated, delivered by email. */
export default function ContactPage() {
  return (
    <Layout>
      <section className="relative overflow-hidden px-5 md:px-10" aria-labelledby="contact-hero">
        {/* sparse geometric scatter, top-right corner */}
        <BannerArt variant="scatter" tone="onLight" opacity={0.11} className="right-0 top-0 hidden h-[240px] w-[360px] md:block" />
        <div className="relative mx-auto max-w-[1360px] pb-12 pt-12 md:pb-16 md:pt-20">
          <Reveal>
            <p className="t-meta text-[var(--brand-text)]">Contact</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 id="contact-hero" className="t-page mt-5 max-w-3xl text-[var(--ink)]">Tell me what you’re working on.</h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] md:text-lg">
              Describe the product and what is not working. You get an honest read on fit and,
              if it fits, a written scope before anything starts.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="contact-form-heading">
        <h2 id="contact-form-heading" className="sr-only">Project enquiry</h2>
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal>
              <EnquiryForm idPrefix="f" />
            </Reveal>
          </div>
          <aside className="md:col-span-5" aria-label="Direct contact and next steps">
            <Reveal delay={60}>
              <div className="rounded-[var(--r-xl)] bg-[var(--pale)] p-7">
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--brand-text)]">
                  The 2-Week UX Diagnostic
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Not sure where to begin? A fixed-scope diagnostic of your key workflows.
                  Findings, prioritised fixes and a roadmap in two weeks. The clearest first step.
                </p>
                <Link to="/services/ux-optimisation" className="u-link mt-4 inline-block text-sm font-semibold text-[var(--brand-text)]">
                  See how it works
                </Link>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-10">
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--brand-text)]">For Business, Call</p>
                <a href="tel:+919618457234" className="u-link mt-3 block w-fit text-base font-semibold text-[var(--brand-text)]">
                  +91 9618457234
                </a>
                <a href={`mailto:${CONTACT_EMAIL}`} className="u-link mt-2 block w-fit break-all text-base font-semibold text-[var(--brand-text)]">
                  {CONTACT_EMAIL}
                </a>
                <ol className="mt-4 border-t border-[var(--border)]">
                  <li className="border-b border-[var(--border)] py-3 text-sm leading-relaxed text-[var(--text-secondary)]">You describe the problem.</li>
                  <li className="border-b border-[var(--border)] py-3 text-sm leading-relaxed text-[var(--text-secondary)]">You get an honest read on fit.</li>
                  <li className="border-b border-[var(--border)] py-3 text-sm leading-relaxed text-[var(--text-secondary)]">If it fits, a written scope with deliverables, timeline and commercials, before anything starts.</li>
                </ol>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  First conversation: 30 minutes. You leave knowing where I would start, whether or not we work together.
                </p>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      <Faq />
    </Layout>
  )
}
