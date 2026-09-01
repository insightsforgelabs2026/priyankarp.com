import { Routes, Route, useLocation } from 'react-router'
import { useEffect } from 'react'
import Home from '@/pages/Home'
import WorkPage from '@/pages/WorkPage'
import CaseStudy from '@/pages/CaseStudy'
import ServicesPage from '@/pages/ServicesPage'
import ProcessPage from '@/pages/ProcessPage'
import AboutPage from '@/pages/AboutPage'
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
    title: 'Priyankar P — Website & UX Design Studio',
    description:
      'Independent Website & UX Design Studio designing websites, digital products and user experiences for startups and technology companies.',
  },
  '/work': {
    title: 'Work — Priyankar P',
    description:
      'Case studies in website design, UX and digital products — real engagements documented from problem to shipped result.',
  },
  '/services': {
    title: 'Services — Priyankar P',
    description:
      'UX design, UI design, websites, digital products, design systems and design engineering — one senior designer, end to end.',
  },
  '/process': {
    title: 'Process — Priyankar P',
    description:
      'Discover, Define, Structure, Design, Prototype, Build, Refine — a clear seven-stage design process with one accountable designer.',
  },
  '/about': {
    title: 'About — Priyankar P',
    description:
      '20 years designing for the web and digital products. An independent studio: one founder, one senior designer, direct collaboration.',
  },
  '/insights': {
    title: 'Insights — Priyankar P',
    description:
      'Opinionated notes on website UX, product design, SaaS and AI interfaces, design systems and design engineering.',
  },
  '/faq': {
    title: 'FAQ — Priyankar P',
    description:
      'Honest answers about working with an independent website & UX design studio — services, process, timelines and commercials.',
  },
  '/contact': {
    title: 'Contact — Priyankar P',
    description:
      'Have something worth designing? Tell me what you are building, what is not working, and what you want to achieve.',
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
        <Route path="/process" element={<ProcessPage />} />
        <Route path="/about" element={<AboutPage />} />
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
