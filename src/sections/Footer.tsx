import { Link } from 'react-router'
import { CONTACT_EMAIL } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="bg-[var(--bg-dark)] text-[var(--on-dark)]">
      <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-10 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="flex items-center gap-3" aria-label="Priyankar P — home">
              <img src="/logo-white.png" alt="Priyankar P logo" className="h-9 w-auto" />
              <span className="text-[14px] font-extrabold uppercase tracking-[0.14em]">Priyankar P</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--on-dark-dim)]">
              Independent Product Design Studio
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--on-dark-dim)]">
              SaaS · Fintech · Health Care
            </p>
          </div>
          <nav className="md:col-span-3" aria-labelledby="f-studio">
            <h4 id="f-studio" className="t-meta text-[var(--on-dark-dim)]">Studio</h4>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              {[
                ['Work', '/work'],
                ['Services', '/services'],
                ['Approach', '/approach'],
                ['About', '/about'],
                ['Insights', '/insights'],
                ['FAQ', '/faq'],
                ['Contact', '/contact'],
                ['Tools', '/tools'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="u-link text-[var(--on-dark)]">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav className="md:col-span-2" aria-labelledby="f-specialized">
            <h4 id="f-specialized" className="t-meta text-[var(--on-dark-dim)]">Specialized</h4>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              {[
                ['Explainable AI', '/services/ai-trust-ux'],
                ['Legacy Modernization', '/services/legacy-modernization'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="u-link text-[var(--on-dark)]">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-2">
            <h4 id="f-contact" className="t-meta text-[var(--on-dark-dim)]">Contact</h4>
            <address className="not-italic">
              <a href={`mailto:${CONTACT_EMAIL}`} className="u-link mt-4 inline-block text-sm font-semibold text-[var(--on-dark)]">
                {CONTACT_EMAIL}
              </a>
            </address>
            <p className="mt-6 text-sm text-[var(--on-dark-dim)]">
              Remote-first. Working with product teams worldwide.
            </p>
          </div>
        </div>
        {/* Oversized wordmark — quiet brand signature at scroll end */}
        {/* Oversized wordmark — decorative SVG, quiet brand signature at scroll end */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 1000 120"
          className="mt-16 w-full select-none md:mt-20"
        >
          <text
            x="0"
            y="96"
            fill="rgba(244,244,251,0.10)"
            fontFamily="Manrope, sans-serif"
            fontWeight="800"
            fontSize="118"
            letterSpacing="-2"
          >
            PRIYANKAR P
          </text>
        </svg>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--on-dark-line)] pt-6 text-[13px] text-[var(--on-dark-dim)]">
          <p>© {new Date().getFullYear()} Priyankar P. All rights reserved.</p>
          <nav className="flex gap-6" aria-labelledby="f-legal">
            <h5 id="f-legal" className="sr-only">Legal</h5>
            <Link to="/privacy" className="u-link">Privacy</Link>
            <Link to="/terms" className="u-link">Terms</Link>
            <Link to="/sitemap" className="u-link">Site map</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
