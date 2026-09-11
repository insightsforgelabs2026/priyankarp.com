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
  compact = false,
}: {
  eyebrow: string
  title: ReactNode
  lede?: ReactNode
  children?: ReactNode
  tone?: 'lav' | 'white'
  className?: string
  compact?: boolean
}) {
  const bg = tone === 'lav' ? 'bg-[var(--lav)]' : 'bg-white'
  const dim = 'text-[var(--paper-dim)]'

  return (
    <section className={`${bg} px-5 text-[var(--ink)] md:px-12 ${compact ? 'pb-8 pt-12 md:pb-10 md:pt-14' : 'flex min-h-[560px] flex-col justify-center pb-12 pt-20 md:pb-16 md:pt-24'} ${className}`}>
      <div className="mx-auto max-w-[1400px]">
        <div className={children ? 'grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14' : ''}>
          <div className={children ? 'lg:col-span-7' : ''}>
            <p className="rail-label text-[var(--text-muted)]">{eyebrow}</p>
            <h1 className={`mt-8 max-w-3xl ${compact ? 'display-sec' : 'display-page'}`}>{title}</h1>
            {lede && (
              <p className={`mt-6 max-w-xl text-base font-normal !leading-relaxed ${dim} ${compact ? '' : 'md:text-xl'}`}>
                {lede}
              </p>
            )}
          </div>
          {children && <div className="lg:col-span-5">{children}</div>}
        </div>
      </div>
    </section>
  )
}
