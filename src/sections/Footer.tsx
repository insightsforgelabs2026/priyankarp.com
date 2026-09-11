import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import { Fade } from '@/components/anim'
import { DISPLAY_EMAIL, mailto } from '@/lib/site'

const primary = [
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
]

export default function Footer() {
  const [copied, setCopied] = useState(false)
  const { pathname } = useLocation()
  const showCta = pathname === '/'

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
    <footer>
      {/* Final CTA — home page only */}
      {showCta && (
      <div className="border-t border-[var(--border)] bg-[var(--bg-primary)] px-5 py-16 md:px-12 md:py-24">
        <div className="mx-auto max-w-[1400px]">
          <Fade>
            <p className="rail-label text-[var(--text-muted)]">Contact Us</p>
            <p className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ink)]">
              <span aria-hidden className="h-2 w-2 rounded-full bg-[var(--brand)]" />
              Now booking new projects
            </p>
            <h2 className="display-page mt-8 max-w-3xl text-[var(--ink)]">
              Have a product that needs <span className="accent-text">serious design?</span>
            </h2>
          </Fade>
          <Fade delay={0.1}>
            <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
              <p className="max-w-md text-base font-normal !leading-relaxed text-[var(--paper-dim)]">
                Tell us what you're building, what needs to change, and where
                you need help. You'll hear back personally with a considered
                reply, not a sales script.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link to="/contact" className="btn-pill justify-center">
                  Contact Us <span aria-hidden>→</span>
                </Link>
                <button
                  onClick={copy}
                  className="btn-ghost justify-center"
                  aria-live="polite"
                >
                  {copied ? 'Copied to clipboard ✓' : DISPLAY_EMAIL}
                </button>
              </div>
            </div>
          </Fade>
        </div>
      </div>
      )}

      {/* Bottom bar — dark, deliberately simple */}
      <div className="border-t border-[var(--on-dark-line)] bg-[var(--bg-inverse)] px-5 text-[var(--on-dark)] md:px-12">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
          <span className="flex items-center gap-3.5">
            <img src="/logo-white.png" alt="" className="h-9 w-auto" />
            <span className="text-sm font-extrabold uppercase tracking-[0.16em] text-[var(--on-dark)]">
              PRIYANKAR P
            </span>
          </span>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium text-[var(--on-dark-dim)]">
              {primary.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium text-[var(--on-dark-dim)]">
            <li>
              <a
                href="https://www.linkedin.com/in/priyankar-p-b06542433/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a href={mailto()} className="transition-colors hover:text-white">
                Email
              </a>
            </li>
          </ul>
        </div>
        <div className="border-t border-[var(--on-dark-line)]">
          <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center justify-between gap-3 py-5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--on-dark-faint)] sm:flex-row">
            <p>© 2026 Priyankar P</p>
            <nav aria-label="Legal">
              <ul className="flex items-center gap-6">
                <li>
                  <Link to="/privacy" className="transition-colors hover:text-white">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="transition-colors hover:text-white">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link to="/sitemap" className="transition-colors hover:text-white">
                    Site map
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}
