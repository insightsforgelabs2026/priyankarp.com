import { useState } from 'react'
import { MaskText, Fade } from '@/components/anim'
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
    <footer id="contact" className="border-t border-[var(--line)] px-5 pb-8 pt-24 md:px-10 md:pt-36">
      <p className="font-mono2 text-[11px] text-[var(--signal)]">Contact — Start a project</p>

      <a href={`mailto:${EMAIL}`} data-cursor="Say hi" className="mt-8 block">
        <MaskText
          className="font-display text-[14vw] leading-[0.86] md:text-[11vw]"
          lines={[
            <span key="l1">Your product,</span>,
            <span key="l2">
              <span className="text-outline transition-colors duration-300 hover:text-[var(--signal)]">
                designed
              </span>
            </span>,
            <span key="l3">
              <span className="text-[var(--signal)]">properly.</span>
            </span>,
          ]}
        />
      </a>

      <Fade className="mt-14">
        <div className="flex flex-col gap-6 border-t border-[var(--line)] pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${EMAIL}`}
              data-cursor="Email"
              className="font-mono2 text-sm underline-offset-4 hover:underline md:text-base"
            >
              {EMAIL}
            </a>
            <button
              onClick={copy}
              data-cursor={copied ? 'Copied' : 'Copy'}
              className="border border-[var(--line)] px-3 py-1.5 font-mono2 text-[10px] text-[var(--paper-dim)] transition-colors hover:border-[var(--signal)] hover:text-[var(--signal)]"
            >
              {copied ? 'Copied ✓' : 'Copy'}
            </button>
          </div>
          <div className="flex gap-8 font-mono2 text-[11px] text-[var(--paper-dim)]">
            {['LinkedIn', 'Behance', 'Dribbble'].map((s) => (
              <a key={s} href={`mailto:${EMAIL}?subject=Via ${s}`} className="underline-offset-4 hover:text-[var(--paper)] hover:underline">
                {s} ↗
              </a>
            ))}
          </div>
        </div>
      </Fade>

      <div className="mt-20 flex flex-col gap-3 border-t border-[var(--line)] pt-6 font-mono2 text-[10px] text-[var(--paper-dim)] md:flex-row md:items-center md:justify-between">
        <span className="flex items-center gap-3">
          <img src="/logo-white.png" alt="" className="h-5 w-auto opacity-70" />
          © 2026 PRP® Design Studio — Independent UX Agency
        </span>
        <span>www.priyankarp.com</span>
        <button onClick={() => scrollToId('#top')} data-cursor="Top" className="text-left underline-offset-4 hover:text-[var(--paper)] hover:underline md:text-right">
          Back to top ↑
        </button>
      </div>
    </footer>
  )
}
