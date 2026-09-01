import type { ReactNode } from 'react'
import GradientPlanes from '@/sections/GradientPlanes'

/**
 * Shared page banner — the studio's geometric plane motif on every page.
 * Variant shifts the plane anchor so sections alternate rhythm.
 */
export default function PageHero({
  eyebrow,
  title,
  lede,
  children,
  tone = 'lav',
  variant = 'right',
  className = '',
}: {
  eyebrow: string
  title: ReactNode
  lede?: ReactNode
  children?: ReactNode
  tone?: 'lav' | 'white'
  variant?: 'right' | 'left'
  className?: string
}) {
  const bg = tone === 'lav' ? 'bg-[var(--lav)]' : 'bg-white'
  const ink = tone === 'lav' ? 'text-[var(--ink)]' : 'text-[var(--ink)]'
  const dim = tone === 'lav' ? 'text-[var(--lav-dim)]' : 'text-[var(--paper-dim)]'
  const flip = variant === 'left' ? '-scale-x-100' : ''

  return (
    <section
      className={`relative overflow-hidden ${bg} px-5 pb-16 pt-16 ${ink} md:px-10 md:pb-24 md:pt-24 ${className}`}
    >
      <div aria-hidden className={`pointer-events-none absolute inset-0 ${flip}`}>
        <GradientPlanes accent intensity={0.6} className="h-full w-full opacity-50 md:opacity-75" />
      </div>
      <div className="relative mx-auto max-w-6xl">
        <p className={`sec-marker ${dim}`}>{eyebrow}</p>
        <h1 className="mt-7 max-w-4xl text-4xl font-extrabold !leading-[1.06] tracking-[-0.02em] sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {lede && (
          <p className={`mt-7 max-w-xl text-base font-normal !leading-relaxed ${dim} md:text-lg`}>
            {lede}
          </p>
        )}
        {children}
      </div>
    </section>
  )
}
