import type { ReactNode } from 'react'
import { Reveal } from '@/components/Reveal'
import BannerArt, { type BannerArtVariant } from '@/components/BannerArt'

/**
 * Shared page lead — compact editorial header: large display headline and
 * a short standfirst on the light page ground. Optional quiet pattern field
 * anchored to the right side.
 */
export default function PageHero({
  title,
  art,
  children,
}: {
  label: string
  title: ReactNode
  banner?: string
  art?: BannerArtVariant
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden px-5 md:px-10">
      {art && (
        <BannerArt variant={art} tone="onLight" opacity={0.09} className="right-0 top-0 hidden h-full w-[320px] md:block" />
      )}
      <div className="relative mx-auto max-w-[1360px] pb-10 pt-12 md:pb-12 md:pt-16">
        <Reveal delay={80}>
          <h1 className="t-page max-w-4xl text-[var(--ink)]">{title}</h1>
        </Reveal>
        {children}
      </div>
    </section>
  )
}
