import Layout from '@/sections/Layout'
import ClosingBand from '@/sections/ClosingBand'
import PageHero from '@/sections/PageHero'
import { faqGroups } from '@/data/faq'
import { Reveal } from '@/components/Reveal'

/** FAQ — practical and commercial. */
export default function FaqPage() {
  return (
    <Layout>
      <PageHero
        label="FAQ"
        title="Answers before we work together."
        lede="Information about services, project scope, timelines, deliverables and how collaboration works."
      />
      <section className="px-5 py-14 md:px-10 md:py-20" aria-label="Questions and answers">
        <div className="mx-auto max-w-[1440px] space-y-14">
          {faqGroups.map((g) => (
            <div key={g.name} className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <Reveal className="md:col-span-4">
                <h2 className="t-sub text-[var(--ink)]">{g.name}</h2>
              </Reveal>
              <div className="md:col-span-8">
                <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                  {g.items.map((f, i) => (
                    <Reveal key={f.q} delay={i * 40} className="py-6">
                      <h3 className="text-base font-semibold text-[var(--ink)]">{f.q}</h3>
                      <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)]">{f.a}</p>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <Reveal>
            <p className="max-w-2xl text-base text-[var(--text-secondary)]">
              Something else on your mind?{' '}
              Email hello@priyankarp.com — you’ll hear back personally.
            </p>
          </Reveal>
        </div>
      </section>
          <ClosingBand />
    </Layout>
  )
}
