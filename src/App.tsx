import { Routes, Route, Navigate, useLocation } from 'react-router'
import { useEffect } from 'react'
import Home from '@/pages/Home'
import WorkPage from '@/pages/WorkPage'
import CaseStudy from '@/pages/CaseStudy'
import ServicesPage from '@/pages/ServicesPage'
import ApproachPage from '@/pages/ApproachPage'
import StudioPage from '@/pages/StudioPage'
import InsightsPage from '@/pages/InsightsPage'
import FaqPage from '@/pages/FaqPage'
import ContactPage from '@/pages/ContactPage'
import PrivacyPage from '@/pages/PrivacyPage'
import TermsPage from '@/pages/TermsPage'
import SitemapPage from '@/pages/SitemapPage'
import NotFoundPage from '@/pages/NotFoundPage'
import { getProject } from '@/data/projects'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const SITE = 'https://www.priyankarp.com'

interface RouteMeta {
  title: string
  description: string
}

const meta: Record<string, RouteMeta> = {
  '/': {
    title: 'Priyankar P — UX & Product Design Studio',
    description:
      'A senior-led UX & product design studio solving complex digital product problems — UX research, product strategy, product design, design systems and digital experiences.',
  },
  '/work': {
    title: 'Selected Work — Priyankar P',
    description:
      'Case studies from a senior-led UX & product design studio — products and experiences where complexity gets in the way, documented from problem to shipped result.',
  },
  '/services': {
    title: 'Services — UX Research, Product Design, Design Systems — Priyankar P',
    description:
      'Design expertise for difficult digital problems: UX research, UX strategy, product design, UX/UI design, design systems and website & digital experience design.',
  },
  '/approach': {
    title: 'Approach — Priyankar P',
    description:
      'We don’t start with screens. Discover, define, explore, design, validate, deliver — a senior-led process that takes products from uncertainty to clarity.',
  },
  '/studio': {
    title: 'Studio — Priyankar P',
    description:
      'A senior-led design studio built around difficult problems. Small by design, senior by default — 20 years across UX, product design and front-end.',
  },
  '/insights': {
    title: 'Insights — Priyankar P',
    description:
      'Short, opinionated notes on product UX, complex SaaS, AI interfaces, design systems and website UX — from real engagements, not content marketing.',
  },
  '/faq': {
    title: 'FAQ — Priyankar P',
    description:
      'Honest answers about working with a senior-led UX & product design studio — services, process, timelines and commercials.',
  },
  '/contact': {
    title: 'Start a Project — Priyankar P',
    description:
      'Tell us what you’re trying to solve — what you’re building, what’s not working, or where your users are struggling.',
  },
  '/privacy': {
    title: 'Privacy Policy — Priyankar P',
    description: 'How priyankarp.com handles your information — in plain language.',
  },
  '/terms': {
    title: 'Terms & Conditions — Priyankar P',
    description: 'The plain-language basis for using this website and working with the studio.',
  },
  '/sitemap': {
    title: 'Site Map — Priyankar P',
    description: 'Every page on priyankarp.com, in one place.',
  },
}

const fallback: RouteMeta = meta['/']

function routeMeta(pathname: string): RouteMeta {
  if (meta[pathname]) return meta[pathname]
  if (pathname.startsWith('/work/')) {
    const p = getProject(pathname.split('/')[2])
    if (p) {
      return {
        title: `${p.name} — Case Study — Priyankar P`,
        description: `${p.tagline}. ${p.category} case study: ${p.result}.`,
      }
    }
  }
  return { title: "Page not found — Priyankar P", description: fallback.description }
}

function setMeta(name: string, content: string, attr: 'name' | 'property' = 'name') {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.content = content
}

function ScrollManager() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    const m = routeMeta(pathname)
    const url = `${SITE}${pathname}`
    document.title = m.title
    setMeta('description', m.description)
    setMeta('og:title', m.title, 'property')
    setMeta('og:description', m.description, 'property')
    setMeta('og:url', url, 'property')
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/work/:slug" element={<CaseStudy />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/approach" element={<ApproachPage />} />
        <Route path="/studio" element={<StudioPage />} />
        {/* legacy URLs — preserved as permanent redirects */}
        <Route path="/process" element={<Navigate to="/approach" replace />} />
        <Route path="/about" element={<Navigate to="/studio" replace />} />
        <Route path="/insights" element={<InsightsPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/sitemap" element={<SitemapPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}
