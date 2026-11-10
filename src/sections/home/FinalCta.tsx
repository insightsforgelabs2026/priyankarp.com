import { CONTACT_EMAIL } from '@/lib/site'
import { Reveal } from '@/components/Reveal'
import EnquiryForm from '@/components/EnquiryForm'

/** NEXT STEP — reference layout: statement left, underline-form right, email below. */
export default function FinalCta() {
  return (
    <section className="bg-[#EDEBFC] px-5 py-16 md:px-10 md:py-24" aria-labelledby="final-cta-heading">
      <div className="mx-auto max-w-[1360px]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-4">
            <h2 id="final-cta-heading" className="t-page text-[var(--ink)]">
              Start your
              <br />
              <span className="text-[var(--brand)]">project</span> with me.
            </h2>
            <p className="mt-6 text-[17px] font-semibold text-[var(--ink)]">
              Tell me what you’re working on.
            </p>
          </Reveal>
          <Reveal delay={120} className="md:col-span-7 md:col-start-6">
            <EnquiryForm underline idPrefix="home" />
            <p className="mt-8 text-[15px] font-semibold text-[var(--ink)]">
              Or mail to:{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="u-link text-[var(--brand)]">
                {CONTACT_EMAIL}
              </a>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
