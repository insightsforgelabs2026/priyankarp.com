import { services } from '@/data/services'
import { projects, getProject } from '@/data/projects'

export const SITE = 'https://www.priyankarp.com'

export interface RouteMeta {
  title: string
  description: string
}

export const meta: Record<string, RouteMeta> = {
  '/': {
    title: 'PriyankarP.com, Independent Product Design for SaaS and AI',
    description:
      'Independent product design practice. I design SaaS products, AI-powered experiences and scalable digital systems for clients in India and internationally.',
  },
  '/work': {
    title: 'Work, Case Studies, Priyankar P',
    description:
      'Two shipped products, designed personally from research to shipped interface: DawnPulse, a client SaaS product, and Framework First, my own venture. Read the full case studies.',
  },
  '/services': {
    title: 'Services, Product Strategy, SaaS UX, AI Design, PriyankarP.com',
    description:
      'Product strategy, SaaS and enterprise UX, AI product design, design systems and UX optimisation. Senior-led, scoped in writing, built to ship.',
  },
  '/capabilities': {
    title: 'Capabilities, PriyankarP.com',
    description:
      'Research, UX architecture, interface design, AI experience design, design systems and frontend development. One senior designer accountable for all of it.',
  },
  '/insights': {
    title: 'Insights, PriyankarP.com',
    description:
      'Working notes on product strategy, trustworthy AI experiences and design systems, drawn from real client engagements.',
  },
  '/about': {
    title: 'About, PriyankarP.com',
    description:
      'Independent product design, led personally. 18+ years across design, digital and front-end development; 10+ years in UX and product design.',
  },
  '/contact': {
    title: 'Start a project, Priyankar P',
    description:
      'Tell me what you’re building and what isn’t working. You’ll hear back from me personally, usually within one working day.',
  },
  '/privacy': {
    title: 'Privacy Policy, Priyankar P',
    description: 'How priyankarp.com handles your information, in plain language.',
  },
  '/terms': {
    title: 'Terms & Conditions, Priyankar P',
    description: 'The plain-language basis for using this website and working with me.',
  },
}

const fallback: RouteMeta = meta['/']

export function routeMeta(rawPathname: string): RouteMeta {
  // normalise: strip trailing slashes (except root) so /work and /work/ resolve identically
  const stripped = rawPathname.replace(/\/+$/, '')
  const pathname = stripped === '' ? '/' : stripped
  if (meta[pathname]) return meta[pathname]
  if (pathname.startsWith('/services/')) {
    const s = services.find((x) => x.slug === pathname.split('/')[2])
    if (s) {
      return {
        title: `${s.title}, Services, Priyankar P`,
        description: `${s.hero} ${s.tagline}`,
      }
    }
  }
  if (pathname.startsWith('/work/')) {
    const p = getProject(pathname.split('/')[2])
    if (p) {
      return {
        title: `${p.name}, Case Study, Priyankar P`,
        description: `${p.tagline}. ${p.category} case study: ${p.result}.`,
      }
    }
  }
  return { title: 'Page not found, Priyankar P', description: fallback.description }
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
  '/capabilities',
  '/insights',
  '/privacy',
  '/terms',
]
