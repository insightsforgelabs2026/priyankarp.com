import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
import { CONTACT_EMAIL } from '@/lib/site'
import { Reveal } from '@/components/Reveal'

const sections = [
  {
    title: 'What this policy covers',
    body: 'This privacy policy explains how priyankarp.com, an independent design studio operated by Priyankar P, handles information when you visit this website or get in touch about a project.',
  },
  {
    title: 'Information you share',
    body: 'If you contact the studio, by email or through the contact page, you may share your name, email address, company, website and details about your project. This information is used only to respond to your enquiry and, if we proceed, to scope and deliver the engagement. It is never sold, rented or shared with third parties for marketing.',
  },
  {
    title: 'Information collected automatically',
    body: 'This website does not use advertising trackers and does not build visitor profiles. Like most websites, basic technical logs (such as pages requested and browser type) may be recorded by the hosting infrastructure for security and reliability purposes.',
  },
  {
    title: 'How your information is used',
    body: 'Enquiry details are used for one purpose: to discuss and, where agreed, deliver design work. Project-related material shared during an engagement is treated as confidential and is not published or referenced without your permission.',
  },
  {
    title: 'How long information is kept',
    body: 'Enquiry correspondence is kept only as long as needed to handle the conversation and any resulting engagement. If you’d like your details removed, ask and they will be deleted.',
  },
  {
    title: 'Your rights',
    body: 'You can ask at any time what information the studio holds about you, request a copy of it, or ask for it to be corrected or deleted. Email the studio and it will be handled promptly.',
  },
  {
    title: 'Changes to this policy',
    body: 'If this policy changes, the updated version will be published on this page. It was last reviewed in 2026.',
  },
  {
    title: 'Contact',
    body: `Questions about privacy or your information: email ${CONTACT_EMAIL}.`,
  },
]

export default function PrivacyPage() {
  return (
    <Layout>
      <PageHero label="Privacy" title="Privacy policy" lede="How priyankarp.com handles your information, in plain language." />
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="privacy-sections">
        <h2 id="privacy-sections" className="sr-only">Policy sections</h2>
        <div className="mx-auto max-w-[780px] space-y-10">
          {sections.map((s) => (
            <Reveal key={s.title}>
              <h3 className="t-sub text-[var(--ink)]">{s.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">{s.body}</p>
            </Reveal>
          ))}
          <Reveal>
            <p className="text-base text-[var(--text-secondary)]">
              Questions? Email <a href={`mailto:${CONTACT_EMAIL}`} className="u-link font-semibold text-[var(--brand)]">{CONTACT_EMAIL}</a>.
            </p>
          </Reveal>
        </div>
      </section>
    </Layout>
  )
}
