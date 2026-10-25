import type { ReactNode } from 'react'
import { Reveal } from '@/components/Reveal'
import MeshBackground from '@/components/MeshBackground'

/**
 * Shared page banner — the home banner's dark technical mesh, applied to
 * every page. Identical system everywhere: label, h1, lede.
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
  children?: ReactNode
}) {
  return (
    <section className="relative px-5 text-[var(--on-dark)] md:px-10">
      <MeshBackground />
      <div className="relative mx-auto max-w-[1440px] pb-16 pt-20 md:pb-24 md:pt-28">
        <Reveal>
          <p className="t-meta border-b border-[var(--on-dark-line)] pb-5">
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
