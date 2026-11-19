import { CONTACT_EMAIL } from '@/lib/site'
import { Reveal } from '@/components/Reveal'
import EnquiryForm from '@/components/EnquiryForm'
import BannerArt from '@/components/BannerArt'

/** NEXT STEP — tinted-green editorial band: display headline, statement left,
 *  enquiry form right, direct email below. Darker than the pale sections,
 *  lighter than the deep-forest footer, so the enquiry moment reads as its
 *  own step between the two.
 *  Rendered inside Layout on every page (idPrefix is unique per page). */
export default function FinalCta({ idPrefix = 'home' }: { idPrefix?: string }) {
  return (
    <section className="relative overflow-hidden bg-[#cde8db] px-5 py-16 md:px-10 md:py-24" aria-labelledby="final-cta-heading">
      {/* very quiet scatter in the bottom-left corner, well clear of the form */}
      <BannerArt variant="scatter" tone="onLight" opacity={0.07} className="bottom-0 left-0 hidden h-[180px] w-[280px] lg:block" />
      <div className="relative mx-auto max-w-[1360px]">
        <Reveal delay={60}>
          <h2 id="final-cta-heading" className="t-hero-sm max-w-4xl text-[var(--ink)]">
            Tell me about your project.
          </h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-12">
          <Reveal delay={120} className="md:col-span-4">
            <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
              Tell me what the product does, what is not working, and what success looks like.
            </p>
            <ol className="mt-6 border-t border-[var(--border)]">
              <li className="border-b border-[var(--border)] py-3 text-sm leading-relaxed text-[var(--text-secondary)]">I read it and reply personally.</li>
              <li className="border-b border-[var(--border)] py-3 text-sm leading-relaxed text-[var(--text-secondary)]">You get an honest read on fit.</li>
              <li className="border-b border-[var(--border)] py-3 text-sm leading-relaxed text-[var(--text-secondary)]">If it fits, a written scope before anything starts.</li>
            </ol>
            <p className="mt-6 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              Prefer email?{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="u-link font-semibold text-[var(--brand-text)]">
                {CONTACT_EMAIL}
              </a>
            </p>
          </Reveal>
          <Reveal delay={180} className="md:col-span-8">
            <EnquiryForm idPrefix={idPrefix} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
