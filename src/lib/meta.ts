import { services } from '@/data/services'
import { projects, getProject } from '@/data/projects'

export const SITE = 'https://www.priyankarp.com'

export interface RouteMeta {
  title: string
  description: string
}

export const meta: Record<string, RouteMeta> = {
  '/': {
    title: 'Solo Product Designer for Complex SaaS Products — Priyankar P',
    description:
      'Find out exactly where your SaaS users give up. 2-Week UX Diagnostic, fixed scope and price in writing — one senior designer, start to finish.',
  },
  '/work': {
    title: 'Selected Work — Priyankar P',
    description:
      'Product and digital design case studies, documented from the original problem to the shipped result.',
  },
  '/services': {
    title: 'Services — Product Design, AI UX, UX Audit, Websites — Priyankar P',
    description:
      'Solving complex product and UX problems: product design, AI product UX, UX audits and a fixed 2-week diagnostic — with website and brand design as complementary services.',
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
  '/process': {
    title: 'Process — Discover, Define, Structure, Design, Deliver — Priyankar P',
    description:
      'How an engagement runs: five clear stages from problem definition to launch and handover, with written scope and sign-off at each step.',
  },
  '/sitemap': {
    title: 'Site Map — Priyankar P',
    description: 'Every page on priyankarp.com, in one place.',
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
  '/process',
  '/contact',
  '/privacy',
  '/terms',
  '/sitemap',
  '/tools',
]
