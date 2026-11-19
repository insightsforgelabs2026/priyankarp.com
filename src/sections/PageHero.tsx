import type { ReactNode } from 'react'
import { Reveal } from '@/components/Reveal'

/**
 * Shared page lead — compact editorial header: large display headline and
 * a short standfirst on the light page ground.
 */
export default function PageHero({
  title,
  children,
}: {
  label: string
  title: ReactNode
  banner?: string
  children?: ReactNode
}) {
  return (
    <section className="px-5 md:px-10">
      <div className="mx-auto max-w-[1360px] pb-10 pt-12 md:pb-12 md:pt-16">
        <Reveal delay={80}>
          <h1 className="t-page max-w-4xl text-[var(--ink)]">{title}</h1>
        </Reveal>
        <div aria-hidden className="mt-8 border-t border-[var(--border)]" />
        {children}
      </div>
    </section>
  )
}
