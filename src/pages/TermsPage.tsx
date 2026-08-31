import { useEffect } from 'react'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import { Fade } from '@/components/anim'
import { DISPLAY_EMAIL, mailto } from '@/lib/site'

const sections = [
  {
    title: 'What these terms cover',
    body: 'These terms govern your use of priyankarp.com — the website of an independent design studio operated by Priyankar P — and the basis on which the studio offers design services. By using this website or engaging the studio, you accept these terms.',
  },
  {
    title: 'The studio and its services',
    body: 'The studio provides UX design, UI design, website design, digital product design, design systems and design engineering. Every engagement is scoped individually: the specific deliverables, timeline, fees and payment schedule for your project are set out in a written proposal agreed before work begins. Where a proposal and these terms differ, the proposal prevails for that engagement.',
  },
  {
    title: 'Proposals and payment',
    body: 'Fees are quoted per engagement and confirmed in the proposal. Payment terms — including any deposit, milestones and final payment — are agreed before work starts. Work begins once the proposal is accepted and any agreed upfront payment is received. Late payment may pause work until the account is current.',
  },
  {
    title: 'Client responsibilities',
    body: 'You agree to provide accurate project information, timely feedback and access to the people and materials the work depends on. You confirm that any content you supply — text, images, data, brand assets — is yours to use and does not infringe anyone else’s rights.',
  },
  {
    title: 'Intellectual property',
    body: 'On full payment, the final approved deliverables for your engagement are assigned to you. The studio retains the right to show the work in its portfolio and case studies unless we agree otherwise in writing. The studio’s pre-existing methods, tools and reusable components remain the studio’s property, licensed to you as part of the deliverables. All content on this website — design, copy, code and case-study material — is the studio’s property and may not be reproduced without permission.',
  },
  {
    title: 'Confidentiality',
    body: 'Material you share during an engagement is treated as confidential and is not published, referenced or shared with third parties without your permission. The same applies in reverse to the studio’s working methods and pricing.',
  },
  {
    title: 'Revisions and changes',
    body: 'Each engagement includes structured review points as defined in the proposal. Changes to scope after sign-off — new features, extra pages, additional rounds beyond those agreed — are quoted and agreed before the extra work begins, so you always approve cost before it exists.',
  },
  {
    title: 'Warranties and liability',
    body: 'The studio commits to professional, senior-level work delivered with reasonable skill and care. Deliverables are provided against the agreed specification; the studio is not liable for indirect losses — lost profit, lost revenue, lost data — arising from use of the work. Nothing in these terms limits liability that cannot be limited by law.',
  },
  {
    title: 'Cancellation',
    body: 'Either side may end an engagement in writing. Work completed and approved up to that point is invoiced and payable; any deposit covers work already underway. What has been paid for and delivered is yours to use.',
  },
  {
    title: 'Third-party services',
    body: 'Websites and products often rely on third-party services — hosting, fonts, analytics, payment providers. Those services are governed by their own terms; the studio can advise on choices but is not responsible for third-party availability or policy changes.',
  },
  {
    title: 'Changes to these terms',
    body: 'If these terms change, the updated version will be published on this page. They were last reviewed in 2026. Terms in force at the time your proposal is signed apply to that engagement.',
  },
  {
    title: 'Contact',
    body: `Questions about these terms: email ${DISPLAY_EMAIL}.`,
  },
]

export default function TermsPage() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <Layout>
      <section className="bg-[var(--navy)] px-5 pb-14 pt-20 md:px-10 md:pb-16 md:pt-28">
        <div className="mx-auto max-w-4xl">
          <Fade>
            <p className="eyebrow text-[var(--paper-faint)]">Legal</p>
            <h1 className="mt-6 text-5xl font-bold leading-[1.08] tracking-[-0.015em] text-[var(--ink)] md:text-6xl">
              Terms &amp; Conditions
            </h1>
            <p className="mt-8 max-w-xl text-base font-normal leading-relaxed text-[var(--paper-dim)] md:text-lg">
              The plain-language basis for using this website and working with
              the studio. Your signed proposal always comes first.
            </p>
          </Fade>
        </div>
      </section>

      <section className="bg-[var(--navy)] px-5 pb-24 md:px-10 md:pb-32">
        <div className="mx-auto max-w-4xl">
          {sections.map((s, i) => (
            <Fade key={s.title} delay={i * 0.03}>
              <div className="border-t border-[var(--line)] py-8 last:border-b">
                <h2 className="text-xl font-bold text-[var(--ink)]">
                  <span className="accent-text mr-3 text-sm font-extrabold">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {s.title}
                </h2>
                <p className="mt-4 max-w-3xl text-sm font-normal leading-relaxed text-[var(--paper-dim)] md:text-base">
                  {s.body}
                </p>
                {s.title === 'Contact' && (
                  <a
                    href={mailto('Terms question')}
                    className="accent-text mt-3 inline-block text-sm font-semibold underline underline-offset-4"
                  >
                    {DISPLAY_EMAIL}
                  </a>
                )}
              </div>
            </Fade>
          ))}
        </div>
      </section>
    </Layout>
  )
}
