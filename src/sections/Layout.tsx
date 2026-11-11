import type { ReactNode } from 'react'
import { useEffect } from 'react'
import { useLocation } from 'react-router'
import Header from '@/sections/Header'
import Footer from '@/sections/Footer'
import FinalCta from '@/sections/home/FinalCta'

/** Routes that already end with their own enquiry moment — no shared Next Step. */
const NO_CTA = new Set(['/', '/contact'])

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation()

  // hash links (e.g. /#ways-to-work from the Services menu) scroll to their section
  useEffect(() => {
    if (!hash) return
    const el = document.getElementById(hash.slice(1))
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [hash])

  // On the homepage the dark hero extends to the viewport top, underneath the
  // transparent fixed header — so no header-height spacer is reserved there.
  const onHome = pathname === '/'
  // Every page except the homepage and /contact ends with the shared
  // "Next step — Start your journey with us." enquiry section, above the footer.
  const showCta = !NO_CTA.has(pathname)

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className={onHome ? 'focus:outline-none' : 'pt-16 focus:outline-none md:pt-[72px]'}
      >
        {children}
      </main>
      {showCta && <FinalCta idPrefix={`cta${pathname.replace(/[^a-z0-9]+/g, '-')}`} />}
      <Footer />
    </>
  )
}
