import { Routes, Route, Navigate, useLocation } from 'react-router'
import { useEffect } from 'react'
import Home from '@/pages/Home'
import CaseStudy from '@/pages/CaseStudy'
import ServicesPage from '@/pages/ServicesPage'
import ServicePage from '@/pages/ServicePage'
import AboutPage from '@/pages/AboutPage'
import CapabilitiesPage from '@/pages/CapabilitiesPage'
import InsightsPage from '@/pages/InsightsPage'
import ContactPage from '@/pages/ContactPage'
import PrivacyPage from '@/pages/PrivacyPage'
import TermsPage from '@/pages/TermsPage'
import NotFoundPage from '@/pages/NotFoundPage'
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
    const stripped = pathname.replace(/\/+$/, '')
    const canonicalPath = stripped === '' ? '/' : stripped
    const url = `${SITE}${canonicalPath}`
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
        {/* "Work" in the nav points at the first case study; there is no index page */}
        <Route path="/work" element={<Navigate to="/work/dawnpulse" replace />} />
        <Route path="/work/:slug" element={<CaseStudy />} />
        <Route path="/work/frameworkfirst" element={<Navigate to="/work/framework-first" replace />} />
        <Route path="/services" element={<ServicesPage />} />
        {/* old service URLs fold to the nearest new service */}
        <Route path="/services/product-design" element={<Navigate to="/services/saas-enterprise-ux" replace />} />
        <Route path="/services/ux-design-audit" element={<Navigate to="/services/ux-optimisation" replace />} />
        <Route path="/services/ux-diagnostic" element={<Navigate to="/services/ux-optimisation" replace />} />
        <Route path="/services/website-design-development" element={<Navigate to="/services/design-systems" replace />} />
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="/capabilities" element={<CapabilitiesPage />} />
        <Route path="/insights" element={<InsightsPage />} />
        <Route path="/process" element={<Navigate to="/about" replace />} />
        <Route path="/tools" element={<Navigate to="/services" replace />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/studio" element={<Navigate to="/about" replace />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/sitemap" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}
