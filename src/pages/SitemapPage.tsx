import { useEffect } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import PageHero from '@/sections/PageHero'
import { Fade } from '@/components/anim'
import { projects } from '@/data/projects'
import { services } from '@/data/services'

const groups = [
  {
    name: 'Main',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Work', to: '/work' },
      { label: 'Services', to: '/services' },
      { label: '— Brand', to: '/services/brand' },
      { label: '— Digital', to: '/services/digital' },
      { label: '— Product', to: '/services/product' },
      { label: '— AI', to: '/services/ai' },
      { label: '— Creative', to: '/services/creative' },
      { label: 'Approach', to: '/approach' },
      { label: 'Insights', to: '/insights' },
      { label: 'FAQ', to: '/faq' },
      { label: "Start a project", to: '/contact' },
    ],
  },
]

export default function SitemapPage() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <Layout>
      <PageHero
        eyebrow="Index"
        title="Site Map"
        lede="Every page on priyankarp.com, in one place."
      />

      <section className="bg-[var(--navy)] px-5 pb-24 md:px-12 md:pb-32">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((g) => (
            <Fade key={g.name}>
              <h2 className="eyebrow text-[var(--paper-faint)]">{g.name}</h2>
              <ul className="mt-5 space-y-1">
                {g.links.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="group flex items-center justify-between border-b border-[var(--line)] py-3 text-base font-semibold text-[var(--ink)] transition-colors hover:text-[var(--ink)]"
                    >
                      {l.label}
                      <span aria-hidden className="text-[var(--paper-faint)] transition-all group-hover:translate-x-1 group-hover:text-[var(--ink)]">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Fade>
          ))}

          <Fade delay={0.05}>
            <h2 className="eyebrow text-[var(--paper-faint)]">Case studies</h2>
            <ul className="mt-5 space-y-1">
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link
                    to={`/work/${p.slug}`}
                    className="group flex items-center justify-between border-b border-[var(--line)] py-3 text-base font-semibold text-[var(--ink)] transition-colors hover:text-[var(--ink)]"
                  >
                    {p.name}
                    <span aria-hidden className="text-[var(--paper-faint)] transition-all group-hover:translate-x-1 group-hover:text-[var(--ink)]">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Fade>

          <Fade delay={0.1}>
            <h2 className="eyebrow text-[var(--paper-faint)]">Services</h2>
            <ul className="mt-5 space-y-1">
              {services.map((s) => (
                <li key={s.title}>
                  <Link
                    to="/services"
                    className="group flex items-center justify-between border-b border-[var(--line)] py-3 text-base font-semibold text-[var(--ink)] transition-colors hover:text-[var(--ink)]"
                  >
                    {s.title}
                    <span aria-hidden className="text-[var(--paper-faint)] transition-all group-hover:translate-x-1 group-hover:text-[var(--ink)]">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Fade>

          <Fade delay={0.15}>
            <h2 className="eyebrow text-[var(--paper-faint)]">Legal</h2>
            <ul className="mt-5 space-y-1">
              {[
                { label: 'Privacy Policy', to: '/privacy' },
                { label: 'Terms & Conditions', to: '/terms' },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="group flex items-center justify-between border-b border-[var(--line)] py-3 text-base font-semibold text-[var(--ink)] transition-colors hover:text-[var(--ink)]"
                  >
                    {l.label}
                    <span aria-hidden className="text-[var(--paper-faint)] transition-all group-hover:translate-x-1 group-hover:text-[var(--ink)]">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Fade>
        </div>
      </section>
    </Layout>
  )
}
