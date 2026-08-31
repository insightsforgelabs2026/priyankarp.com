import { useState } from 'react'
import { Fade } from '@/components/anim'
import Stars from '@/sections/Cosmos'
import { scrollToId } from '@/lib/scroll'

const EMAIL = 'hello@priyankarp.com'

export default function Footer() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <footer id="contact" className="cosmos relative overflow-hidden">
      <Stars count={50} />
      <div className="planet" aria-hidden />

      <div className="relative z-10 flex flex-col items-center px-5 pb-56 pt-28 text-center md:pt-36">
        <Fade>
          <p className="font-mono2 text-[11px] uppercase tracking-[0.14em] text-[var(--violet)]">
            Start your journey with us
          </p>
          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-extralight leading-[1.1] tracking-[-0.01em] text-white md:text-7xl">
            Let's design the product your users{' '}
            <span className="grad-text font-light">deserve.</span>
          </h2>
          <p className="mx-auto mt-7 max-w-md text-sm font-light leading-relaxed text-[var(--paper-dim)] md:text-base">
            Tell us where your product hurts. You'll get a senior point of view
            — not a sales pitch.
          </p>
        </Fade>
        <Fade delay={0.12}>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <a href={`mailto:${EMAIL}?subject=Schedule a meeting`} data-cursor="Book" className="btn-pill">
              Schedule a meeting <span aria-hidden>→</span>
            </a>
            <button
              onClick={copy}
              data-cursor={copied ? 'Copied' : 'Copy'}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-6 py-3 text-sm font-light text-[var(--paper)] transition-colors hover:border-[var(--violet)] hover:text-white"
            >
              {copied ? 'Copied ✓' : EMAIL}
            </button>
          </div>
        </Fade>
      </div>

      <div className="relative z-10 border-t border-[var(--line)] bg-[rgba(5,7,15,0.6)] backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-8 md:flex-row md:justify-between md:px-10">
          <span className="flex items-center gap-3">
            <img src="/logo-white.png" alt="" className="h-6 w-auto opacity-90" />
            <span className="font-mono2 text-[10px] uppercase tracking-[0.1em] text-[var(--paper-dim)]">
              © 2026 PRP® Design Studio — Independent UX Agency
            </span>
          </span>
          <div className="flex gap-7 font-mono2 text-[10px] uppercase tracking-[0.1em] text-[var(--paper-dim)]">
            {['LinkedIn', 'Behance', 'Dribbble'].map((s) => (
              <a
                key={s}
                href={`mailto:${EMAIL}?subject=Via ${s}`}
                className="transition-colors hover:text-white"
              >
                {s} ↗
              </a>
            ))}
          </div>
          <div className="flex items-center gap-6 font-mono2 text-[10px] uppercase tracking-[0.1em] text-[var(--paper-dim)]">
            <span>www.priyankarp.com</span>
            <button
              onClick={() => scrollToId('#top')}
              data-cursor="Top"
              className="transition-colors hover:text-white"
            >
              Top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
