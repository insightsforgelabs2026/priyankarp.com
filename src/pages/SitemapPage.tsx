import { Link } from 'react-router'
import Layout from '@/sections/Layout'
import MeshBackground from '@/components/MeshBackground'

const groups: { name: string; links: [string, string][] }[] = [
  {
    name: 'Studio',
    links: [
      ['Home', '/'],
      ['Work', '/work'],
      ['Services', '/services'],
      ['Approach', '/approach'],
      ['About', '/about'],
      ['Insights', '/insights'],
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
      ['Explainable AI (Enterprise)', '/services/ai-trust-ux'],
      ['Legacy Modernization', '/services/legacy-modernization'],
    ],
  },
  {
    name: 'Tools',
    links: [
      ['Workflow Friction Calculator', '/tools'],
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
      <section className="relative px-5 py-16 text-[var(--on-dark)] md:px-10 md:py-24">
        <MeshBackground />
        <div className="relative mx-auto max-w-[1440px]">
          <h1 className="t-page">Site map</h1>
          <h2 className="sr-only">All pages</h2>
          <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {groups.map((g) => (
              <div key={g.name}>
                <h3 className="t-meta text-[var(--on-dark-dim)]">{g.name}</h3>
                <ul className="mt-4 space-y-2.5 text-[15px] font-semibold">
                  {g.links.map(([label, to]) => (
                    <li key={to}>
                      <Link to={to} className="u-link text-[var(--on-dark)]">{label}</Link>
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
