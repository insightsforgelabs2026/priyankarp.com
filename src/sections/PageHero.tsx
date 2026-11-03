import type { ReactNode } from 'react'
import { Reveal } from '@/components/Reveal'
import MeshBackground from '@/components/MeshBackground'
import PageBanner from '@/components/PageBanner'

export type BannerName =
  | 'work'
  | 'services'
  | 'product-design'
  | 'ai-ml-experience'
  | 'ux-design-audit'
  | 'ux-diagnostic'
  | 'website-design-development'
  | 'process'
  | 'about'
  | 'contact'
  | 'tools'

/**
 * Shared page banner — dark canvas, label + h1 + lede on the left,
 * a page-specific art-directed visual on the right. The visual stays
 * subordinate: decorative, right-weighted, hidden on small screens.
 */
export default function PageHero({
  label,
  title,
  lede,
  banner,
  children,
}: {
  label: string
  title: ReactNode
  lede?: string
  banner?: BannerName
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden px-5 text-[var(--on-dark)] md:px-10">
      <MeshBackground />
      {banner && <PageBanner name={banner} />}
      <div className="relative mx-auto max-w-[1440px] pb-16 pt-20 md:pb-24 md:pt-28">
        <Reveal>
          <p className="t-meta border-[var(--on-dark-line)] pb-5">
            <span className="text-[var(--brand-on-dark)]">{label}</span>
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="t-page mt-10 max-w-4xl md:mt-14">{title}</h1>
        </Reveal>
        {lede && (
          <Reveal delay={160}>
            <p className="t-lede mt-8 max-w-2xl text-[var(--on-dark-dim)]">{lede}</p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  )
}
