import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
import FinalCta from '@/sections/home/FinalCta'
import { faqGroups } from '@/data/faq'
import { Reveal } from '@/components/Reveal'

/** FAQ — practical and commercial. */
export default function FaqPage() {
  return (
    <Layout>
      <PageHero
        label="FAQ"
        title="Honest answers, before you ask"
        lede="Working with an independent studio: who does the work, how engagements start, and what things cost."
      />
      <section className="px-5 py-14 md:px-10 md:py-20" aria-label="Questions and answers">
        <div className="mx-auto max-w-[1440px] space-y-14">
          {faqGroups.map((g) => (
            <div key={g.name} className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <Reveal className="md:col-span-4">
                <h2 className="t-sub text-[var(--ink)]">{g.name}</h2>
              </Reveal>
              <div className="md:col-span-8">
                <dl className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                  {g.items.map((f, i) => (
                    <Reveal key={f.q} delay={i * 40} className="py-6">
                      <dt className="text-base font-bold text-[var(--ink)]">{f.q}</dt>
                      <dd className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)]">{f.a}</dd>
                    </Reveal>
                  ))}
                </dl>
              </div>
            </div>
          ))}
          <Reveal>
            <p className="max-w-2xl text-base text-[var(--text-secondary)]">
              Something else on your mind?{' '}
              <Link to="/contact" className="u-link font-bold text-[var(--brand)]">Ask directly</Link> — you’ll hear back personally.
            </p>
          </Reveal>
        </div>
      </section>
      <FinalCta />
    </Layout>
  )
}
