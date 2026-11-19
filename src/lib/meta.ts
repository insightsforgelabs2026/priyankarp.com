import { services } from '@/data/services'
import { projects, getProject } from '@/data/projects'

export const SITE = 'https://www.priyankarp.com'

export interface RouteMeta {
  title: string
  description: string
}

export const meta: Record<string, RouteMeta> = {
  '/': {
    title: 'Independent Product Designer for SaaS, Enterprise & AI | Priyankar P',
    description:
      'Independent product design practice. I design SaaS products, AI-powered experiences and scalable digital systems for clients in India and internationally.',
  },
  '/work': {
    title: 'Work: Case Studies | Priyankar P',
    description:
      'Two shipped products, designed personally from research to shipped interface: DawnPulse, a client SaaS product, and Framework First, my own venture. Read the full case studies.',
  },
  '/services': {
    title: 'Services: Product Strategy, SaaS UX, AI Design | Priyankar P',
    description:
      'Product strategy, SaaS and enterprise UX, AI product design, design systems and UX optimisation. Senior-led, scoped in writing, built to ship.',
  },
  '/capabilities': {
    title: 'Design Capabilities: Research, UX Architecture, Design Systems | Priyankar P',
    description:
      'Research, UX architecture, interface design, AI experience design, design systems and frontend development. One senior designer accountable for all of it.',
  },
  '/insights': {
    title: 'Insights | Priyankar P',
    description:
      'Working notes on product strategy, trustworthy AI experiences and design systems, drawn from real client engagements.',
  },
  '/about': {
    title: 'About: Senior Product Designer, 18+ Years | Priyankar P',
    description:
      'Independent product design, led personally. 18+ years across design, digital and front-end development; 10+ years in UX and product design.',
  },
  '/contact': {
    title: 'Start a Project | Priyankar P',
    description:
      'Tell me what you’re building and what isn’t working. I read every enquiry and reply personally with an honest read on fit.',
  },
  '/privacy': {
    title: 'Privacy Policy | Priyankar P',
    description: 'How priyankarp.com handles your information, in plain language.',
  },
  '/terms': {
    title: 'Terms & Conditions | Priyankar P',
    description: 'The plain-language basis for using this website and working with me.',
  },
}

const fallback: RouteMeta = meta['/']

/** Keyword-targeted titles for service pages (Part D of the conversion strategy). */
const SERVICE_TITLE: Record<string, string> = {
  'product-strategy': 'Product Strategy',
  'saas-enterprise-ux': 'SaaS & Enterprise UX Design',
  'ai-product-design': 'AI Product Design',
  'design-systems': 'Design Systems',
  'ux-optimisation': 'UX Optimisation & UX Audit',
}

export function routeMeta(rawPathname: string): RouteMeta {
  // normalise: strip trailing slashes (except root) so /work and /work/ resolve identically
  const stripped = rawPathname.replace(/\/+$/, '')
  const pathname = stripped === '' ? '/' : stripped
  if (meta[pathname]) return meta[pathname]
  if (pathname.startsWith('/services/')) {
    const s = services.find((x) => x.slug === pathname.split('/')[2])
    if (s) {
      return {
        title: `${SERVICE_TITLE[s.slug] ?? s.title} | Services | Priyankar P`,
        description: `${s.hero} ${s.tagline}`,
      }
    }
  }
  if (pathname.startsWith('/work/')) {
    const p = getProject(pathname.split('/')[2])
    if (p) {
      return {
        title: `${p.name}: Case Study | Priyankar P`,
        description: `${p.tagline}. ${p.category} case study: ${p.result}.`,
      }
    }
  }
  return { title: 'Page not found | Priyankar P', description: fallback.description }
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
