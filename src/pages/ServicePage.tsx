import { Link, Navigate, useParams } from 'react-router'
import Layout from '@/sections/Layout'
import FinalCta from '@/sections/home/FinalCta'
import { services } from '@/data/services'
import { Reveal } from '@/components/Reveal'

/** Service detail — problem, what the studio does, deliverables, engagement, outcome. */
export default function ServicePage() {
  const { slug } = useParams()
  const s = services.find((x) => x.slug === slug)
  if (!s) return <Navigate to="/services" replace />

  return (
    <Layout>
      <section className="border-b border-[var(--border)] px-5 md:px-10">
        <div className="mx-auto max-w-[1440px] pb-14 pt-16 md:pb-20 md:pt-24">
          <Reveal>
            <nav className="t-meta text-[var(--text-muted)]" aria-label="Breadcrumb">
              <ol className="flex items-center">
                <li><Link to="/services" className="u-link text-[var(--brand)]">Services</Link></li>
                <li aria-hidden><span className="mx-2">/</span></li>
                <li aria-current="page">{s.n}</li>
              </ol>
            </nav>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="t-page mt-5 max-w-3xl text-[var(--ink)]">{s.hero}</h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lede mt-6 max-w-2xl text-[var(--text-secondary)]">{s.tagline}</p>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-14 md:px-10 md:py-20" aria-label={`${s.title} details`}>
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 md:grid-cols-12">
          <div className="space-y-12 md:col-span-8">
            <Reveal>
              <div>
                <h2 className="s-label"><span className="n">01</span> The problem it answers</h2>
                <p className="t-sub mt-6 max-w-2xl text-[var(--ink)]">{s.problem}</p>
              </div>
            </Reveal>
            <Reveal>
              <div>
                <h2 className="s-label"><span className="n">02</span> What the studio does</h2>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">{s.what}</p>
              </div>
            </Reveal>
            <Reveal>
              <div>
                <h2 className="s-label"><span className="n">03</span> What you walk away with</h2>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">{s.outcome}</p>
              </div>
            </Reveal>
          </div>
          <aside className="md:col-span-4">
            <Reveal delay={100}>
              <div className="border border-[var(--border)] bg-[var(--surface)] p-7">
                <h3 className="t-meta text-[var(--text-muted)]">Deliverables</h3>
                <ul className="mt-4 space-y-2 text-sm font-semibold text-[var(--ink)]">
                  {s.deliverables.map((d) => (
                    <li key={d} className="border-b border-[var(--border)] pb-2 last:border-0">{d}</li>
                  ))}
                </ul>
                <h3 className="t-meta mt-8 text-[var(--text-muted)]">Engagement</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{s.engagement}</p>
                <Link to="/contact" className="btn mt-8 w-full justify-center">Start a Project</Link>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
      <FinalCta />
    </Layout>
  )
}
