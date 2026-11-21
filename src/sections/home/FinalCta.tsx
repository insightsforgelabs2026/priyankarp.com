import { CONTACT_EMAIL } from '@/lib/site'
import { Reveal } from '@/components/Reveal'
import EnquiryForm from '@/components/EnquiryForm'
import BannerArt from '@/components/BannerArt'

/** NEXT STEP — deep-green editorial band (#195743): display headline, statement
 *  left, enquiry form right, direct email below. Sits between the pale page
 *  sections and the deeper forest footer (#0f2a21), so the enquiry moment
 *  reads as its own step between the two. All content uses on-dark tokens;
 *  contrast checked: heading 7.75:1, body 5.27:1, email link (#7fdcb6) 5.16:1.
 *  Rendered inside Layout on every page (idPrefix is unique per page). */
export default function FinalCta({ idPrefix = 'home' }: { idPrefix?: string }) {
  return (
    <section className="relative overflow-hidden bg-[#195743] px-5 py-16 md:px-10 md:py-24" aria-labelledby="final-cta-heading">
      {/* very quiet scatter in the bottom-left corner, well clear of the form */}
      <BannerArt variant="scatter" tone="onDark" opacity={0.09} className="bottom-0 left-0 hidden h-[180px] w-[280px] lg:block" />
      <div className="relative mx-auto max-w-[1360px]">
        <Reveal delay={60}>
          <h2 id="final-cta-heading" className="t-hero-sm max-w-4xl text-[var(--on-dark)]">
            Tell me about your project.
          </h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-12">
          <Reveal delay={120} className="md:col-span-4">
            <p className="text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
              Tell me what the product does, what is not working, and what success looks like.
            </p>
            <ol className="mt-6 border-t border-[var(--on-dark-line)]">
              <li className="border-b border-[var(--on-dark-line)] py-3 text-sm leading-relaxed text-[var(--on-dark-dim)]">I read it and reply personally.</li>
              <li className="border-b border-[var(--on-dark-line)] py-3 text-sm leading-relaxed text-[var(--on-dark-dim)]">You get an honest read on fit.</li>
              <li className="border-b border-[var(--on-dark-line)] py-3 text-sm leading-relaxed text-[var(--on-dark-dim)]">If it fits, a written scope before anything starts.</li>
            </ol>
            <p className="mt-6 text-[15px] leading-relaxed text-[var(--on-dark-dim)]">
              Prefer email?{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="u-link font-semibold text-[#7fdcb6]">
                {CONTACT_EMAIL}
              </a>
            </p>
          </Reveal>
          <Reveal delay={180} className="md:col-span-8">
            <EnquiryForm idPrefix={idPrefix} dark />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
