import { useEffect, useRef, type ReactNode } from 'react'

/**
 * Scroll reveal — opacity + small translate, once. Honors reduced-motion
 * via CSS. IntersectionObserver + a scroll fallback so fast/jump scrolling
 * never leaves content hidden. No libraries.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'section' | 'li' | 'span'
}) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const show = () => el.classList.add('in')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      show()
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            show()
            io.disconnect()
            window.removeEventListener('scroll', onScroll)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )
    io.observe(el)
    // fallback: reveal anything at or above the viewport on any scroll —
    // IO doesn't report elements that move from below to above in one jump
    const onScroll = () => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
        show()
        io.disconnect()
        window.removeEventListener('scroll', onScroll)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll() // in case it mounts already in view
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </Tag>
  )
}
