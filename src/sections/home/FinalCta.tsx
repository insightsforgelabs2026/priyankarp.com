import { CONTACT_EMAIL } from '@/lib/site'
import { Reveal } from '@/components/Reveal'
import EnquiryForm from '@/components/EnquiryForm'

/** NEXT STEP — statement left, enquiry form right, direct email below.
 *  Rendered inside Layout on every page (idPrefix is unique per page). */
export default function FinalCta({ idPrefix = 'home' }: { idPrefix?: string }) {
  return (
    <section className="bg-[#030629] px-5 py-16 text-[var(--on-dark)] md:px-10 md:py-24" aria-labelledby="final-cta-heading">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <p className="t-meta text-[var(--brand-on-dark)]">Next step</p>
        </Reveal>
        <Reveal delay={60}>
          <h2 id="final-cta-heading" className="t-page mt-8 max-w-4xl">
            Tell me what you’re working on.
          </h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-12 border-t border-[var(--on-dark-line)] pt-10 md:grid-cols-12">
          <Reveal delay={120} className="md:col-span-4">
            <p className="max-w-md text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
              Share a little about your business, your goals and the design challenge you’re
              trying to solve. You’ll hear back personally, usually within one working day.
            </p>
            <p className="mt-6 text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
              Prefer email?{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="u-link font-semibold text-[var(--brand-on-dark)]">
                {CONTACT_EMAIL}
              </a>
            </p>
          </Reveal>
          <Reveal delay={180} className="md:col-span-8">
            <EnquiryForm dark idPrefix={idPrefix} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
