import { useEffect } from 'react'
import { Link } from 'react-router'
import { initLenis } from '@/lib/scroll'
import Layout from '@/sections/Layout'
import { Fade } from '@/components/anim'
import { projects } from '@/data/projects'
import { coreServices } from '@/sections/CoreServices'

const groups = [
  {
    name: 'Main',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Work', to: '/work' },
      { label: 'Services', to: '/services' },
      { label: 'Process', to: '/process' },
      { label: 'About', to: '/about' },
      { label: 'Insights', to: '/insights' },
      { label: 'FAQ', to: '/faq' },
      { label: 'Contact', to: '/contact' },
    ],
  },
]

export default function SitemapPage() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <Layout>
      <section className="bg-[var(--navy)] px-5 pb-14 pt-20 md:px-10 md:pb-16 md:pt-28">
        <div className="mx-auto max-w-6xl">
          <Fade>
            <p className="eyebrow text-[var(--paper-faint)]">Index</p>
            <h1 className="mt-6 text-5xl font-bold leading-[1.08] tracking-[-0.015em] text-[var(--ink)] md:text-6xl">
              Site Map
            </h1>
            <p className="mt-8 max-w-xl text-base font-normal leading-relaxed text-[var(--paper-dim)] md:text-lg">
              Every page on priyankarp.com, in one place.
            </p>
          </Fade>
        </div>
      </section>

      <section className="bg-[var(--navy)] px-5 pb-24 md:px-10 md:pb-32">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((g) => (
            <Fade key={g.name}>
              <h2 className="eyebrow text-[var(--paper-faint)]">{g.name}</h2>
              <ul className="mt-5 space-y-1">
                {g.links.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="group flex items-center justify-between border-b border-[var(--line)] py-3 text-base font-semibold text-[var(--ink)] transition-colors hover:text-[var(--blue)]"
                    >
                      {l.label}
                      <span aria-hidden className="text-[var(--paper-faint)] transition-all group-hover:translate-x-1 group-hover:text-[var(--blue)]">→</span>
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
                    className="group flex items-center justify-between border-b border-[var(--line)] py-3 text-base font-semibold text-[var(--ink)] transition-colors hover:text-[var(--blue)]"
                  >
                    {p.name}
                    <span aria-hidden className="text-[var(--paper-faint)] transition-all group-hover:translate-x-1 group-hover:text-[var(--blue)]">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Fade>

          <Fade delay={0.1}>
            <h2 className="eyebrow text-[var(--paper-faint)]">Services</h2>
            <ul className="mt-5 space-y-1">
              {coreServices.map((s) => (
                <li key={s.title}>
                  <Link
                    to="/services"
                    className="group flex items-center justify-between border-b border-[var(--line)] py-3 text-base font-semibold text-[var(--ink)] transition-colors hover:text-[var(--blue)]"
                  >
                    {s.title}
                    <span aria-hidden className="text-[var(--paper-faint)] transition-all group-hover:translate-x-1 group-hover:text-[var(--blue)]">→</span>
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
                    className="group flex items-center justify-between border-b border-[var(--line)] py-3 text-base font-semibold text-[var(--ink)] transition-colors hover:text-[var(--blue)]"
                  >
                    {l.label}
                    <span aria-hidden className="text-[var(--paper-faint)] transition-all group-hover:translate-x-1 group-hover:text-[var(--blue)]">→</span>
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
