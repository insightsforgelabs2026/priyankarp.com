import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const el = dotRef.current
    const label = labelRef.current
    if (!el || !label) return

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let tx = x
    let ty = y
    let scale = 1
    let tScale = 1
    let raf = 0

    const onMove = (e: MouseEvent) => {
      tx = e.clientX
      ty = e.clientY
    }
    const onOver = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest?.('[data-cursor]') as HTMLElement | null
      if (t) {
        label.textContent = t.getAttribute('data-cursor') || ''
        tScale = 5
        el.classList.add('cursor-active')
      } else {
        tScale = 1
        el.classList.remove('cursor-active')
      }
    }
    const loop = () => {
      x += (tx - x) * 0.18
      y += (ty - y) * 0.18
      scale += (tScale - scale) * 0.16
      el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${scale})`
      raf = requestAnimationFrame(loop)
    }
    loop()
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
    }
  }, [])

  return (
    <div ref={dotRef} className="cursor-dot" aria-hidden>
      <span ref={labelRef} className="cursor-label" />
    </div>
  )
}
