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
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const titles: Record<string, string> = {
  '/': 'Priyankar P — Website & UX Design Studio',
  '/work': 'Work — Priyankar P',
  '/services': 'Services — Priyankar P',
  '/process': 'Process — Priyankar P',
  '/about': 'About — Priyankar P',
  '/insights': 'Insights — Priyankar P',
  '/faq': 'FAQ — Priyankar P',
  '/contact': 'Contact — Priyankar P',
  '/privacy': 'Privacy Policy — Priyankar P',
  '/terms': 'Terms & Conditions — Priyankar P',
  '/sitemap': 'Site Map — Priyankar P',
}

function ScrollManager() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title =
      titles[pathname] ??
      (pathname.startsWith('/work/')
        ? 'Case Study — Priyankar P'
        : 'Priyankar P — Website & UX Design Studio')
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
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  )
}
