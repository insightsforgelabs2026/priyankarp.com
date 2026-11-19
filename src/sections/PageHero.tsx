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
      <div className="mx-auto max-w-[1360px] pb-12 pt-14 md:pb-16 md:pt-20">
        <Reveal delay={80}>
          <h1 className="t-page max-w-4xl text-[var(--ink)]">{title}</h1>
        </Reveal>
        {children}
      </div>
    </section>
  )
}
