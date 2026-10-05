import { services } from '@/data/services'
import { projects, getProject } from '@/data/projects'

export const SITE = 'https://www.priyankarp.com'

export interface RouteMeta {
  title: string
  description: string
}

export const meta: Record<string, RouteMeta> = {
  '/': {
    title: 'Priyankar P — Product Design Studio',
    description:
      'Independent product design studio. Your product has a problem — let’s find it. Product design, UX design, AI product design, UX audits, SaaS branding and design systems for products that need to work.',
  },
  '/work': {
    title: 'Selected Work — Priyankar P',
    description:
      'Product and digital design case studies, documented from the original problem to the shipped result.',
  },
  '/services': {
    title: 'Services — Product Design, AI, UX Audit, Partnership — Priyankar P',
    description:
      'Product design, AI product design, UX audits and design partnerships for complex digital products.',
  },
  '/approach': {
    title: 'Approach — Priyankar P',
    description:
      'A clear path from problem to product: understand, structure, design, validate.',
  },
  '/about': {
    title: 'About — Priyankar P',
    description:
      'Independent product design, led personally. 20+ years across design, digital and front-end development; 10+ years in UX and product design.',
  },
  '/insights': {
    title: 'Insights — Priyankar P',
    description:
      'Short studio notes on product design: auditing before redesigning, making AI understandable, and modernizing legacy workflows without breaking them.',
  },
  '/faq': {
    title: 'FAQ — Priyankar P',
    description:
      'Honest answers about working with an independent design studio: who does the work, how engagements start and what things cost.',
  },
  '/contact': {
    title: 'Contact — Priyankar P',
    description:
      'Have a product problem? Tell me what you’re building, what’s not working and where you need help. You’ll hear back personally.',
  },
  '/privacy': {
    title: 'Privacy Policy — Priyankar P',
    description: 'How priyankarp.com handles your information, in plain language.',
  },
  '/terms': {
    title: 'Terms & Conditions — Priyankar P',
    description: 'The plain-language basis for using this website and working with the studio.',
  },
  '/tools': {
    title: 'Tools — Workflow Friction Calculator — Priyankar P',
    description:
      'Put a number on the problem: estimate what abandoned workflows and UX friction cost your product each month.',
  },
  '/services/ai-trust-ux': {
    title: 'Explainable AI for Enterprise — Priyankar P',
    description:
      'Explainable AI design for enterprise products: audit trails, visible uncertainty and human-in-the-loop workflows that compliance teams can sign off.',
  },
  '/services/legacy-modernization': {
    title: 'Legacy System Modernization — Complex Workflow & ERP UX — Priyankar P',
    description:
      'UX modernization for complex enterprise and ERP software: information architecture, workflow simplification and phased redesign without breaking backend logic.',
  },
  '/sitemap': {
    title: 'Site Map — Priyankar P',
    description: 'Every page on priyankarp.com, in one place.',
  },
}

const fallback: RouteMeta = meta['/']

export function routeMeta(pathname: string): RouteMeta {
  if (meta[pathname]) return meta[pathname]
  if (pathname.startsWith('/services/')) {
    const s = services.find((x) => x.slug === pathname.split('/')[2])
    if (s) {
      return {
        title: `${s.title} — Services — Priyankar P`,
        description: `${s.hero} ${s.tagline}`,
      }
    }
  }
  if (pathname.startsWith('/work/')) {
    const p = getProject(pathname.split('/')[2])
    if (p) {
      return {
        title: `${p.name} — Case Study — Priyankar P`,
        description: `${p.tagline}. ${p.category} case study: ${p.result}.`,
      }
    }
  }
  return { title: 'Page not found — Priyankar P', description: fallback.description }
}

/** Every public route — used by the sitemap and the prerender build. */
export const allRoutes: string[] = [
  '/',
  '/work',
  ...projects.map((p) => `/work/${p.slug}`),
  '/services',
  ...services.map((s) => `/services/${s.slug}`),
  '/approach',
  '/about',
  '/insights',
  '/faq',
  '/contact',
  '/privacy',
  '/terms',
  '/sitemap',
  '/tools',
  '/services/ai-trust-ux',
  '/services/legacy-modernization',
]
