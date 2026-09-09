import { useState } from 'react'
import { Link } from 'react-router'
import { Fade } from '@/components/anim'
import { DISPLAY_EMAIL, mailto } from '@/lib/site'

const sitemap = [
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'Approach', to: '/approach' },
  { label: 'About', to: '/about' },
  { label: 'Insights', to: '/insights' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
]

const serviceLinks = [
  { label: 'Brand', to: '/services/brand' },
  { label: 'Digital', to: '/services/digital' },
  { label: 'Product', to: '/services/product' },
  { label: 'AI', to: '/services/ai' },
  { label: 'Creative', to: '/services/creative' },
]

const socials = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/priyankar-p-b06542433/',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z',
  },
  {
    label: 'X',
    href: 'https://x.com/hellopriyankarp',
    path: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/hellopriyankarp/',
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61593783042230',
    path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
  },
]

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
    <footer>
      {/* CTA — its own quiet moment, separated from the navigation grid */}
      <div className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--bg-primary)] px-5 py-24 md:px-12 md:py-36">
        <div className="relative mx-auto max-w-[1400px]">
          <Fade>
            <p className="rail-label text-[var(--text-muted)]">Start a project</p>
            <p className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--ink)]">
              <span aria-hidden className="h-2 w-2 rounded-full bg-[var(--brand)]" />
              Now booking new projects
            </p>
            <h2 className="display-page mt-8 max-w-3xl text-[var(--ink)]">
              Have a <span className="accent-text">design problem?</span>
            </h2>
          </Fade>
          <Fade delay={0.1}>
            <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
              <p className="max-w-md text-base font-normal !leading-relaxed text-[var(--paper-dim)]">
                Tell us what you're building, what needs to change, and where you
                need help. You'll hear back personally — a considered reply,
                not a sales script.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link to="/contact" className="btn-pill justify-center">
                  Start a project <span aria-hidden>→</span>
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

      {/* Link grid — dark navy, deliberately separate from the CTA above */}
      <div className="border-t border-[var(--on-dark-line)] bg-[var(--bg-inverse)] px-5 text-[var(--on-dark)] md:px-12">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 py-20 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <span className="flex items-center gap-3.5">
              <img src="/logo-white.png" alt="" className="h-11 w-auto" />
              <span className="text-sm font-extrabold uppercase tracking-[0.16em] text-[var(--on-dark)]">
                PRIYANKAR P
              </span>
            </span>
            <p className="mt-4 text-[13px] font-normal !leading-relaxed text-[var(--on-dark-dim)]">
              Designing brands, products and digital experiences — a
              multidisciplinary studio for ambitious teams and complex
              problems.
            </p>
          </div>
          <nav aria-label="Footer">
            <p className="eyebrow text-[var(--on-dark-faint)]">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[var(--on-dark-dim)]">
              {sitemap.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="eyebrow text-[var(--on-dark-faint)]">Services</p>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[var(--on-dark-dim)]">
              {serviceLinks.map((s) => (
                <li key={s.to}>
                  <Link to={s.to} className="transition-colors hover:text-white">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-[var(--on-dark-faint)]">For Business</p>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[var(--on-dark-dim)]">
              <li>
                <a href={mailto()} className="transition-colors hover:text-white">
                  {DISPLAY_EMAIL}
                </a>
              </li>
              <li>
                Call{' '}
                <a href="tel:+916304195801" className="transition-colors hover:text-white">
                  +91 63041 95801
                </a>
              </li>
              <li className="pt-2">
                <Link to="/sitemap" className="text-[13px] transition-colors hover:text-white">
                  Site Map
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-[var(--on-dark-faint)]">Follow Our Work</p>
            <ul className="mt-4 flex flex-wrap items-center gap-2.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} — Priyankar P (opens in new tab)`}
                    className="flex h-10 w-10 items-center justify-center border border-[var(--on-dark-line)] text-[var(--on-dark-dim)] transition-colors hover:border-white hover:text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className="h-[16px] w-[16px]"
                    >
                      <path d={s.path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-[var(--on-dark-line)]">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center justify-between gap-3 py-5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--on-dark-faint)] sm:flex-row">
          <p>© 2026 Priyankar P</p>
          <nav aria-label="Legal">
            <ul className="flex items-center gap-6">
              <li>
                <Link to="/privacy" className="transition-colors hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="transition-colors hover:text-white">
                  Terms &amp; Conditions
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
