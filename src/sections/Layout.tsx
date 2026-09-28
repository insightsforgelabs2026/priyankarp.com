import type { ReactNode } from 'react'
import { useEffect } from 'react'
import { useLocation } from 'react-router'
import Header from '@/sections/Header'
import Footer from '@/sections/Footer'

export default function Layout({ children }: { children: ReactNode }) {
  const { hash } = useLocation()

  // hash links (e.g. /#ways-to-work from the Services menu) scroll to their section
  useEffect(() => {
    if (!hash) return
    const el = document.getElementById(hash.slice(1))
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [hash])

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="pt-16 focus:outline-none md:pt-[72px]">
        {children}
      </main>
      <Footer />
    </>
  )
}
