import Layout from '@/sections/Layout'
import { CONTACT_EMAIL } from '@/lib/site'
import { Link } from 'react-router'
import { Reveal } from '@/components/Reveal'
import MeshBackground from '@/components/MeshBackground'
import PageBanner from '@/components/PageBanner'
import EnquiryForm from '@/components/EnquiryForm'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

/** Contact — the enquiry form. Accessible, validated, delivered by email. */
export default function ContactPage() {
  return (
    <Layout>
      <section className="relative overflow-hidden px-5 text-[var(--on-dark)] md:px-10">
        <MeshBackground />
        <PageBanner name="contact" />
        <div className="relative mx-auto max-w-[1360px] pb-12 pt-14 md:pb-16 md:pt-20">
          <Reveal>
            <p className="t-meta text-[var(--on-dark-dim)]">
              <span className="text-[var(--brand-on-dark)]">Contact</span>
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="t-page mt-5 max-w-3xl">Tell me what you’re working on.</h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lede mt-6 max-w-2xl text-[var(--on-dark-dim)]">
              Share your goals, challenges and what you need help with. Start a conversation about
              your project — you’ll hear back personally, usually within one working day.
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
              <Card className="border-[var(--brand)]">
                <CardHeader>
                  <CardTitle className="t-meta text-[var(--brand)]">Start here</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-base font-semibold leading-snug text-[var(--ink)]">
                    The 2-Week UX Diagnostic
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    Not sure where to begin? A fixed-scope diagnostic of your key workflows —
                    findings, prioritised fixes and a roadmap in two weeks. The clearest first step.
                  </p>
                  <Link to="/services/ux-diagnostic" className="u-link mt-4 inline-block text-sm font-semibold text-[var(--brand)]">
                    See how it works →
                  </Link>
                </CardContent>
              </Card>
            </Reveal>
            <Reveal delay={100}>
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="t-meta text-[var(--text-secondary)]">Prefer email?</CardTitle>
                </CardHeader>
                <CardContent>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="u-link inline-block text-base font-semibold text-[var(--brand)]">
                    {CONTACT_EMAIL}
                  </a>
                  <h3 className="t-meta mt-8 text-[var(--text-secondary)]">What happens next</h3>
                  <ol className="mt-3 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    <li>You describe the problem.</li>
                    <li>You get an honest read on fit, within one working day.</li>
                    <li>If it fits, a written scope with deliverables, timeline and commercials — before anything starts.</li>
                  </ol>
                </CardContent>
              </Card>
            </Reveal>
          </aside>
        </div>
      </section>
    </Layout>
  )
}
