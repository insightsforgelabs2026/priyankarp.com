import { Routes, Route, Navigate, useLocation } from 'react-router'
import { useEffect } from 'react'
import Home from '@/pages/Home'
import WorkPage from '@/pages/WorkPage'
import CaseStudy from '@/pages/CaseStudy'
import ServicesPage from '@/pages/ServicesPage'
import ServicePage from '@/pages/ServicePage'
import { services } from '@/data/services'
import { notes } from '@/data/notes'
import ApproachPage from '@/pages/ApproachPage'
import AboutPage from '@/pages/AboutPage'
import InsightsPage from '@/pages/InsightsPage'
import NotePage from '@/pages/NotePage'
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
    title: 'Priyankar P — Independent Design & Digital Studio',
    description:
      'Designing brands, products and digital experiences. A multidisciplinary design studio helping ambitious companies turn complex ideas into clear, useful and scalable experiences.',
  },
  '/work': {
    title: 'Selected Work — Priyankar P',
    description:
      'Work across brand, digital and product — case studies documented honestly, from problem to shipped result.',
  },
  '/services': {
    title: 'Services — Brand, Digital, Product, AI, Creative — Priyankar P',
    description:
      'Five disciplines, one accountable hand: brand, digital, product, AI and creative — from strategy to implementation.',
  },
  '/approach': {
    title: 'Approach — Priyankar P',
    description:
      'Understand first. Design second. A senior-led method from uncertainty to clarity — understand, define, explore, design, validate, build, evolve.',
  },
  '/insights': {
    title: 'Insights — Priyankar P',
    description:
      'Short, opinionated notes on AI products, enterprise UX, design systems and UX strategy — from real practice, not content marketing.',
  },
  '/about': {
    title: 'About — Priyankar P',
    description:
      'One senior designer, the whole problem. What the studio believes, how it works, and why direct collaboration matters.',
  },
  '/faq': {
    title: 'FAQ — Priyankar P',
    description:
      'Honest answers about working with an independent design studio — services, process, timelines and commercials.',
  },
  '/contact': {
    title: 'Start a Project — Priyankar P',
    description:
      'Tell us what you’re building, changing or trying to make clearer. You’ll hear back personally.',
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
  if (pathname.startsWith('/insights/')) {
    const n = notes.find((x) => x.slug === pathname.split('/')[2])
    if (n) {
      return {
        title: `${n.title} — Insights — Priyankar P`,
        description: n.body.split('. ')[0] + '.',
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
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }))
      }
    } else {
      window.scrollTo(0, 0)
    }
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
        <Route path="/work/frameworkfirst" element={<Navigate to="/work/framework-first" replace />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="/approach" element={<ApproachPage />} />
        {/* legacy URLs — preserved as permanent redirects */}
        <Route path="/process" element={<Navigate to="/approach" replace />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/studio" element={<Navigate to="/about" replace />} />
        <Route path="/insights" element={<InsightsPage />} />
        <Route path="/insights/:slug" element={<NotePage />} />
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
