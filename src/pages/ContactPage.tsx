import Layout from '@/sections/Layout'
import { CONTACT_EMAIL } from '@/lib/site'
import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import SectionTag from '@/components/SectionTag'
import EnquiryForm from '@/components/EnquiryForm'

/** Contact — the enquiry form. Accessible, validated, delivered by email. */
export default function ContactPage() {
  return (
    <Layout>
      <section className="px-5 md:px-10">
        <div className="mx-auto max-w-[1360px] pb-12 pt-14 md:pb-16 md:pt-20">
          <Reveal>
            <SectionTag label="Contact" className="max-w-md" />
          </Reveal>
          <Reveal delay={80}>
            <h1 className="t-page mt-5 max-w-3xl text-[var(--ink)]">Tell me what you’re working on.</h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lede mt-6 max-w-2xl text-[var(--text-secondary)]">
              Share your goals, challenges and what you need help with. I reply personally,
              usually within one working day.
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
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">
                  The 2-Week UX Diagnostic
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Not sure where to begin? A fixed-scope diagnostic of your key workflows.
                  Findings, prioritised fixes and a roadmap in two weeks. The clearest first step.
                </p>
                <Link to="/services/ux-diagnostic" className="u-link mt-4 inline-block text-sm font-semibold text-[var(--brand-text)]">
                  See how it works
                </Link>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-10 border-t border-[var(--border)] pt-6">
                <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--brand-text)]">For Business, Call</p>
                <a href="tel:+919618457234" className="u-link mt-3 inline-block text-base font-semibold text-[var(--brand-text)]">
                  +91 9618457234
                </a>
                <a href={`mailto:${CONTACT_EMAIL}`} className="u-link mt-2 inline-block break-all text-base font-semibold text-[var(--brand-text)]">
                  {CONTACT_EMAIL}
                </a>
                <ol className="mt-4 border-t border-[var(--border)]">
                  <li className="border-b border-[var(--border)] py-3 text-sm leading-relaxed text-[var(--text-secondary)]">You describe the problem.</li>
                  <li className="border-b border-[var(--border)] py-3 text-sm leading-relaxed text-[var(--text-secondary)]">You get an honest read on fit, within one working day.</li>
                  <li className="border-b border-[var(--border)] py-3 text-sm leading-relaxed text-[var(--text-secondary)]">If it fits, a written scope with deliverables, timeline and commercials, before anything starts.</li>
                </ol>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </Layout>
  )
}
