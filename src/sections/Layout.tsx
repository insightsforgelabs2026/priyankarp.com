import type { ReactNode } from 'react'
import Header from '@/sections/Header'
import Footer from '@/sections/Footer'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-[var(--navy)] text-[var(--paper)]">
      <Header />
      <main className="pt-[60px] md:pt-[64px]">{children}</main>
      <Footer />
    </div>
  )
}
