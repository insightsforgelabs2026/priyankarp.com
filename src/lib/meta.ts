import { services } from '@/data/services'
import { projects, getProject } from '@/data/projects'

export const SITE = 'https://www.priyankarp.com'

export interface RouteMeta {
  title: string
  description: string
}

export const meta: Record<string, RouteMeta> = {
  '/': {
    title: 'Product Design Studio for SaaS, Enterprise & AI Teams — Priyankar P',
    description:
      'Independent product design studio. I help SaaS, enterprise and AI teams turn complex workflows into intuitive digital products — product design, AI product UX and UX audits, from design through development.',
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
  '/about': {
    title: 'About — Priyankar P',
    description:
      'Independent product design, led personally. 20+ years across design, digital and front-end development; 10+ years in UX and product design.',
  },
  '/contact': {
    title: 'Contact — Priyankar P',
    description:
      'Have a product problem? Tell me what you’re building, what’s not working and where you need help. You’ll hear back personally.',
  },
  '/audit': {
    title: 'Free Website Audit — One Page, One Problem — Priyankar P',
    description:
      'Request a free one-page website audit: the single problem most in the way of your page’s goal, read personally — not an automated report.',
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
  '/about',
  '/contact',
  '/audit',
  '/privacy',
  '/terms',
  '/sitemap',
  '/tools',
]
