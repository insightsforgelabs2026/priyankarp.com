import { useState } from 'react'
import { Link } from 'react-router'
import { Fade } from '@/components/anim'
import Stars from '@/sections/Cosmos'
import { DISPLAY_EMAIL, mailto } from '@/lib/site'

export default function Footer() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(DISPLAY_EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <footer className="cosmos relative overflow-hidden">
      <Stars count={50} />
      <div className="planet" aria-hidden />

      <div className="relative z-10 flex flex-col items-center px-5 pb-52 pt-28 text-center md:pt-36">
        <Fade>
          <p className="font-mono2 text-[11px] uppercase tracking-[0.14em] text-[var(--violet)]">
            Start your journey with us
          </p>
          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-extralight leading-[1.1] tracking-[-0.01em] text-white md:text-7xl">
            Let's design the product your users{' '}
            <span className="grad-text font-light">deserve.</span>
          </h2>
        </Fade>
        <Fade delay={0.12}>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <Link to="/contact" data-cursor="Book" className="btn-pill">
              Schedule a meeting <span aria-hidden>→</span>
            </Link>
            <button
              onClick={copy}
              data-cursor={copied ? 'Copied' : 'Copy'}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-6 py-3 text-sm font-light text-[var(--paper)] transition-colors hover:border-[var(--violet)] hover:text-white"
            >
              {copied ? 'Copied ✓' : DISPLAY_EMAIL}
            </button>
          </div>
        </Fade>
      </div>

      <div className="relative z-10 border-t border-[var(--line)] bg-[rgba(5,7,15,0.6)] backdrop-blur-sm">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 py-10 md:grid-cols-4 md:px-10">
          <div>
            <span className="flex items-center gap-3">
              <img src="/logo-white.png" alt="" className="h-7 w-auto" />
              <span className="font-mono2 text-[10px] uppercase tracking-[0.1em] text-white">
                Priyankar P — Design Studio
              </span>
            </span>
            <p className="mt-4 text-xs font-light leading-relaxed text-[var(--paper-dim)]">
              Independent UX design agency. Twenty years of craft, one senior
              designer, zero handoffs.
            </p>
          </div>
          <div>
            <p className="font-mono2 text-[10px] uppercase tracking-[0.12em] text-[var(--violet)]">Studio</p>
            <ul className="mt-4 space-y-2.5 text-sm font-light text-[var(--paper-dim)]">
              <li><Link to="/work" className="transition-colors hover:text-white">Work</Link></li>
              <li><Link to="/services" className="transition-colors hover:text-white">Services</Link></li>
              <li><Link to="/studio" className="transition-colors hover:text-white">About the studio</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-mono2 text-[10px] uppercase tracking-[0.12em] text-[var(--violet)]">Services</p>
            <ul className="mt-4 space-y-2.5 text-sm font-light text-[var(--paper-dim)]">
              <li><Link to="/services" className="transition-colors hover:text-white">UX Audit & Research</Link></li>
              <li><Link to="/services" className="transition-colors hover:text-white">Product UX Design</Link></li>
              <li><Link to="/services" className="transition-colors hover:text-white">Design Systems</Link></li>
              <li><Link to="/services" className="transition-colors hover:text-white">UX Strategy</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-mono2 text-[10px] uppercase tracking-[0.12em] text-[var(--violet)]">Contact</p>
            <ul className="mt-4 space-y-2.5 text-sm font-light text-[var(--paper-dim)]">
              <li>
                <a href={mailto()} className="transition-colors hover:text-white">{DISPLAY_EMAIL}</a>
              </li>
              <li><span>www.priyankarp.com</span></li>
              <li className="flex gap-5 pt-1 font-mono2 text-[10px] uppercase tracking-[0.1em]">
                {['LinkedIn', 'Behance', 'Dribbble'].map((s) => (
                  <a key={s} href={mailto(`Via ${s}`)} className="transition-colors hover:text-white">
                    {s} ↗
                  </a>
                ))}
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[var(--line)] px-5 py-5 text-center font-mono2 text-[10px] uppercase tracking-[0.1em] text-[var(--paper-dim)] md:px-10">
          © 2026 Priyankar P — Design Studio — Independent UX Agency
        </div>
      </div>
    </footer>
  )
}
