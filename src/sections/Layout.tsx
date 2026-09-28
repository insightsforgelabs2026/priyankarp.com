import type { ReactNode } from 'react'
import Header from '@/sections/Header'
import Footer from '@/sections/Footer'

export default function Layout({ children }: { children: ReactNode }) {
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
