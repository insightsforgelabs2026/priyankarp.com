import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Preloader({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const numRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obj = { v: 0 }
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        v: 100,
        duration: 1.7,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (numRef.current)
            numRef.current.textContent = String(Math.round(obj.v)).padStart(3, '0') + '%'
          if (barRef.current) barRef.current.style.transform = `scaleX(${obj.v / 100})`
        },
        onComplete: () => {
          gsap.to(ref.current, {
            yPercent: -100,
            duration: 1,
            ease: 'power4.inOut',
            delay: 0.2,
            onComplete: onDone,
          })
        },
      })
    }, ref)
    return () => ctx.revert()
  }, [onDone])

  return (
    <div
      ref={ref}
      className="cosmos fixed inset-0 z-[100] flex flex-col justify-between px-5 py-6 md:px-10 md:py-8"
    >
      <div className="flex justify-between font-mono2 text-[10px] text-[var(--paper-dim)] md:text-xs">
        <span>Priyankar P — Design Studio</span>
        <span>Independent UX Agency — 2026</span>
      </div>
      <div className="flex items-end justify-between gap-6">
        <img src="/logo-white.png" alt="PRP" className="h-[24vw] w-auto opacity-95 md:h-[15vw]" />
        <span ref={numRef} className="font-mono2 text-sm text-[var(--paper-dim)] md:text-base">
          000%
        </span>
      </div>
      <div className="h-px w-full bg-[var(--line)]">
        <div
          ref={barRef}
          className="h-px origin-left scale-x-0 bg-gradient-to-r from-[var(--blue)] to-[var(--violet)]"
        />
      </div>
    </div>
  )
}
