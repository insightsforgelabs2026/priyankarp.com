import { Link } from 'react-router'
import Layout from '@/sections/Layout'

const groups: { name: string; links: [string, string][] }[] = [
  {
    name: 'Studio',
    links: [
      ['Home', '/'],
      ['Work', '/work'],
      ['Services', '/services'],
      ['Approach', '/approach'],
      ['About', '/about'],
      ['FAQ', '/faq'],
      ['Contact', '/contact'],
    ],
  },
  {
    name: 'Case studies',
    links: [
      ['DawnPulse', '/work/dawnpulse'],
      ['Framework First', '/work/framework-first'],
    ],
  },
  {
    name: 'Services',
    links: [
      ['AI/ML Experience', '/services/ai-ml-experience'],
      ['Product Design', '/services/product-design'],
      ['SaaS Branding', '/services/saas-branding'],
      ['Design Systems', '/services/design-systems'],
      ['UX Design & Audit', '/services/ux-design-audit'],
      ['Figma Design & Prototyping', '/services/figma-design-prototyping'],
    ],
  },
  {
    name: 'Legal',
    links: [
      ['Privacy', '/privacy'],
      ['Terms', '/terms'],
    ],
  },
]

export default function SitemapPage() {
  return (
    <Layout>
      <section className="px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1440px]">
          <h1 className="t-page text-[var(--ink)]">Site map</h1>
          <h2 className="sr-only">All pages</h2>
          <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {groups.map((g) => (
              <div key={g.name}>
                <h3 className="t-meta text-[var(--text-muted)]">{g.name}</h3>
                <ul className="mt-4 space-y-2.5 text-[15px] font-semibold">
                  {g.links.map(([label, to]) => (
                    <li key={to}>
                      <Link to={to} className="u-link text-[var(--ink)]">{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  )
}
