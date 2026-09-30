import { Routes, Route, Navigate, useLocation } from 'react-router'
import { useEffect } from 'react'
import Home from '@/pages/Home'
import WorkPage from '@/pages/WorkPage'
import CaseStudy from '@/pages/CaseStudy'
import ServicesPage from '@/pages/ServicesPage'
import ServicePage from '@/pages/ServicePage'
import ApproachPage from '@/pages/ApproachPage'
import AboutPage from '@/pages/AboutPage'
import FaqPage from '@/pages/FaqPage'
import ContactPage from '@/pages/ContactPage'
import PrivacyPage from '@/pages/PrivacyPage'
import TermsPage from '@/pages/TermsPage'
import SitemapPage from '@/pages/SitemapPage'
import NotFoundPage from '@/pages/NotFoundPage'
import AiTrustUxPage from '@/pages/AiTrustUxPage'
import LegacyModernizationPage from '@/pages/LegacyModernizationPage'
import ToolsPage from '@/pages/ToolsPage'
import { SITE, routeMeta } from '@/lib/meta'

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
  }, [pathname, hash])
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
        {/* specialized services — registered before the generic :slug route */}
        <Route path="/services/ai-trust-ux" element={<AiTrustUxPage />} />
        <Route path="/services/legacy-modernization" element={<LegacyModernizationPage />} />
        <Route path="/tools" element={<ToolsPage />} />
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="/approach" element={<ApproachPage />} />
        {/* legacy URLs — preserved as permanent redirects */}
        <Route path="/process" element={<Navigate to="/approach" replace />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/studio" element={<Navigate to="/about" replace />} />
        {/* Insights section removed — redirect old URLs to Work */}
        <Route path="/insights" element={<Navigate to="/work" replace />} />
        <Route path="/insights/:slug" element={<Navigate to="/work" replace />} />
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
