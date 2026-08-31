import { useEffect } from 'react'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import { Fade } from '@/components/anim'
import { DISPLAY_EMAIL, mailto } from '@/lib/site'

const sections = [
  {
    title: 'What this policy covers',
    body: 'This privacy policy explains how priyankarp.com — an independent design studio operated by Priyankar P — handles information when you visit this website or get in touch about a project.',
  },
  {
    title: 'Information you share',
    body: 'If you contact the studio — by email or through the contact page — you may share your name, email address, company, website and details about your project. This information is used only to respond to your enquiry and, if we proceed, to scope and deliver the engagement. It is never sold, rented or shared with third parties for marketing.',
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
    body: `Questions about privacy or your information: email ${DISPLAY_EMAIL}.`,
  },
]

export default function PrivacyPage() {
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
              Privacy Policy
            </h1>
            <p className="mt-8 max-w-xl text-base font-normal leading-relaxed text-[var(--paper-dim)] md:text-lg">
              Plain-language, like everything else here. The short version:
              your information is used to talk about your project — nothing
              else.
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
                    0{i + 1}
                  </span>
                  {s.title}
                </h2>
                <p className="mt-4 max-w-3xl text-sm font-normal leading-relaxed text-[var(--paper-dim)] md:text-base">
                  {s.body}
                </p>
                {s.title === 'Contact' && (
                  <a
                    href={mailto('Privacy question')}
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
