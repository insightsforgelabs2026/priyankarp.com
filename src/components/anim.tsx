import { useEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Lines slide up out of an overflow mask when scrolled into view. */
export function MaskText({
  lines,
  className = '',
  lineClass = '',
  delay = 0,
}: {
  lines: ReactNode[]
  className?: string
  lineClass?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.to('.mask-line > span', {
        y: 0,
        duration: 1.2,
        ease: 'power4.out',
        stagger: 0.1,
        delay,
        scrollTrigger: { trigger: ref.current, start: 'top 88%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [delay])
  return (
    <div ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="mask-line">
          <span className={lineClass}>{l}</span>
        </span>
      ))}
    </div>
  )
}

/** Word-staggered reveal — splits children text into per-word spans that
 *  rise into place on scroll. Words keep natural wrapping (inline-block). */
export function WordReveal({
  text,
  className = '',
  as: Tag = 'h1',
  stagger = 0.045,
  ariaHidden = false,
}: {
  text: string
  className?: string
  as?: 'h1' | 'h2' | 'p' | 'span'
  stagger?: number
  ariaHidden?: boolean
}) {
  const ref = useRef<HTMLElement>(null)
  const words = text.split(' ')
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const spans = el.querySelectorAll('.w')
    spans.forEach((s, i) => {
      ;(s as HTMLElement).style.transitionDelay = `${i * stagger}s`
    })
    if (prefersReduced()) {
      el.classList.add('in')
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add('in')
            io.disconnect()
          }
        })
      },
      { threshold: 0.2 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [text, stagger])
  return (
    <Tag ref={ref as never} className={`wreveal ${className}`} {...(ariaHidden ? { 'aria-hidden': true } : { 'aria-label': text })}>
      {words.map((w, i) => (
        <span key={i} className="w" aria-hidden>
          {w}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}

/** Simple fade-up on scroll. `as` lets it render as a semantic element (e.g. li). */
export function Fade({
  children,
  className = '',
  delay = 0,
  y = 32,
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: 'div' | 'li' | 'span'
}) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: 'power3.out',
          delay,
          scrollTrigger: { trigger: ref.current, start: 'top 90%' },
        }
      )
    }, ref)
    return () => ctx.revert()
  }, [delay, y])
  return (
    <Tag
      ref={ref as never}
      className={className}
      style={prefersReduced() ? undefined : { opacity: 0 }}
    >
      {children}
    </Tag>
  )
}
