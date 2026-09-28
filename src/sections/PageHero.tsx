import type { ReactNode } from 'react'
import { Reveal } from '@/components/Reveal'

/** Shared page banner — editorial, restrained, identical system on every page. */
export default function PageHero({
  label,
  title,
  lede,
  children,
}: {
  label: string
  title: ReactNode
  lede?: string
  children?: ReactNode
}) {
  return (
    <section className="border-b border-[var(--border)] px-5 md:px-10">
      <div className="mx-auto max-w-[1440px] pb-14 pt-16 md:pb-20 md:pt-24">
        <Reveal>
          <p className="t-meta text-[var(--text-muted)]">
            <span className="text-[var(--brand)]">{label}</span>
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="t-page mt-5 max-w-3xl text-[var(--ink)]">{title}</h1>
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
