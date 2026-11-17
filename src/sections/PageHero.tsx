import type { ReactNode } from 'react'
import { Reveal } from '@/components/Reveal'
import SectionTag from '@/components/SectionTag'

/**
 * Shared page lead — compact editorial header: section tag, large display
 * headline and a short standfirst on the light page ground.
 */
export default function PageHero({
  label,
  title,
  lede,
  children,
}: {
  label: string
  title: ReactNode
  lede?: string
  banner?: string
  children?: ReactNode
}) {
  return (
    <section className="px-5 md:px-10">
      <div className="mx-auto max-w-[1360px] pb-12 pt-14 md:pb-16 md:pt-20">
        <Reveal>
          <SectionTag label={label} className="max-w-md" />
        </Reveal>
        <Reveal delay={80}>
          <h1 className="t-page mt-8 max-w-4xl text-[var(--ink)]">{title}</h1>
        </Reveal>
        {lede && (
          <Reveal delay={160}>
            <p className="t-lede mt-6 max-w-2xl text-[var(--text-secondary)]">{lede}</p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  )
}
