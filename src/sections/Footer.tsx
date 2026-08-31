import { useState } from 'react'
import { Link } from 'react-router'
import { Fade } from '@/components/anim'
import { DISPLAY_EMAIL, mailto } from '@/lib/site'

const sitemap = [
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'Process', to: '/process' },
  { label: 'About', to: '/about' },
  { label: 'Insights', to: '/insights' },
  { label: 'FAQ', to: '/faq' },
]

const serviceLinks = [
  'UX Design',
  'UI Design',
  'Websites',
  'Digital Products',
  'Design Systems',
  'Design Engineering',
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
      {/* CTA block — light */}
      <div className="border-t border-[var(--line)] bg-[var(--bg-secondary)] px-5 py-24 text-center md:px-10 md:py-32">
        <Fade>
          <p className="eyebrow text-[var(--paper-faint)]">Start a project</p>
          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-bold leading-[1.1] tracking-[-0.015em] text-[var(--ink)] md:text-6xl">
            Have something <span className="accent-text">worth designing?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base font-normal leading-relaxed text-[var(--paper-dim)]">
            Tell me what you're building and the problem it solves. You'll get
            a considered reply — not a sales script.
          </p>
        </Fade>
        <Fade delay={0.12}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/contact" className="btn-pill justify-center">
              Start a Project <span aria-hidden>→</span>
            </Link>
            <button
              onClick={copy}
              className="btn-ghost justify-center"
              aria-live="polite"
            >
              {copied ? 'Copied to clipboard ✓' : DISPLAY_EMAIL}
            </button>
          </div>
        </Fade>
      </div>

      {/* Link grid — dark navy */}
      <div className="bg-[var(--bg-inverse)] text-[var(--on-dark)]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-16 sm:grid-cols-2 md:grid-cols-4 md:px-10">
          <div>
            <span className="flex items-center gap-3.5">
              <img src="/logo-white.png" alt="" className="h-11 w-auto" />
              <span className="text-sm font-extrabold uppercase tracking-[0.16em] text-[var(--on-dark)]">
                Priyankar P
              </span>
            </span>
            <p className="mt-4 text-[13px] font-normal leading-relaxed text-[var(--on-dark-dim)]">
              Independent website & UX design studio. One senior designer,
              twenty years of experience, end-to-end accountability.
            </p>
          </div>
          <nav aria-label="Footer">
            <p className="eyebrow text-[var(--on-dark-faint)]">Studio</p>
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
                <li key={s}>
                  <Link to="/services" className="transition-colors hover:text-white">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-[var(--on-dark-faint)]">Contact</p>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[var(--on-dark-dim)]">
              <li>
                <a href={mailto()} className="transition-colors hover:text-white">
                  {DISPLAY_EMAIL}
                </a>
              </li>
              <li>www.priyankarp.com</li>
              <li className="pt-2">
                <Link
                  to="/sitemap"
                  className="text-[13px] transition-colors hover:text-white"
                >
                  Site Map
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[var(--on-dark-line)] px-5 py-5 md:px-10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--on-dark-faint)] sm:flex-row">
            <span>© 2026 Priyankar P — Website & UX Design Studio</span>
            <span className="flex items-center gap-5">
              <Link to="/privacy" className="transition-colors hover:text-white">
                Privacy Policy
              </Link>
              <Link to="/terms" className="transition-colors hover:text-white">
                Terms &amp; Conditions
              </Link>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
