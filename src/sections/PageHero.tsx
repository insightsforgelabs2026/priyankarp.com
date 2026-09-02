import type { ReactNode } from 'react'

/**
 * Shared page banner — oversized editorial statement.
 * Clean, no decorative backdrop; type carries the page.
 */
export default function PageHero({
  eyebrow,
  title,
  lede,
  children,
  tone = 'lav',
  className = '',
}: {
  eyebrow: string
  title: ReactNode
  lede?: ReactNode
  children?: ReactNode
  tone?: 'lav' | 'white'
  className?: string
}) {
  const bg = tone === 'lav' ? 'bg-[var(--lav)]' : 'bg-white'
  const dim = 'text-[var(--paper-dim)]'

  return (
    <section className={`${bg} px-5 pb-16 pt-24 text-[var(--ink)] md:px-12 md:pb-24 md:pt-32 ${className}`}>
      <div className="mx-auto max-w-[1400px]">
        <p className="rail-label text-[var(--text-muted)]">{eyebrow}</p>
        <h1 className="display-page mt-10 max-w-5xl">{title}</h1>
        {lede && (
          <p className={`mt-8 max-w-xl text-base font-normal !leading-relaxed ${dim} md:text-xl`}>
            {lede}
          </p>
        )}
        {children}
      </div>
    </section>
  )
}
