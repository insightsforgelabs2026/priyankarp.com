import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
import FinalCta from '@/sections/home/FinalCta'
import { services } from '@/data/services'
import { Reveal } from '@/components/Reveal'

/** Services — professional offerings, product-first. */
export default function ServicesPage() {
  return (
    <Layout>
      <PageHero
        label="Services"
        title="Design services, scoped around your problem"
        lede="Product design is the core of the practice; digital, brand, AI and creative work support it. Every engagement starts from the problem, not a package."
      />
      <section className="px-5 py-14 md:px-10 md:py-20" aria-labelledby="svc-list-heading">
        <h2 id="svc-list-heading" className="sr-only">Service categories</h2>
        <ol className="mx-auto max-w-[1440px] border-t border-[var(--border)]">
          {services.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={i * 50} className="border-b border-[var(--border)]">
              <Link
                to={`/services/${s.slug}`}
                className="group grid grid-cols-1 gap-3 py-8 transition-colors md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <span className="t-meta text-[var(--brand)] md:col-span-1">{s.n}</span>
                <h3 className="t-sub text-[var(--ink)] transition-colors group-hover:text-[var(--brand)] md:col-span-4">
                  {s.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[var(--text-secondary)] md:col-span-6">{s.tagline}</p>
                <span className="text-sm font-bold text-[var(--brand)] md:col-span-1 md:text-right" aria-hidden>→</span>
              </Link>
            </Reveal>
          ))}
        </ol>
      </section>
      <FinalCta />
    </Layout>
  )
}
