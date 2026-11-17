import { Link } from 'react-router'
import { CONTACT_EMAIL } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="bg-[var(--bg-dark)] text-[var(--on-dark)]">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 md:px-10 md:pt-20">
        {/* Colophon — quiet brand statement */}
        <div className="border-b border-[var(--on-dark-line)] pb-10 md:pb-14">
          <p className="mt-2 max-w-4xl text-2xl font-semibold tracking-[-0.01em] md:text-3xl">
            Founder-led digital product design for SaaS, AI and complex systems.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-12 py-12 sm:grid-cols-2 md:py-14 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3" aria-label="Priyankar P, home">
              <img src="/logo-white.png" alt="Priyankar P logo" className="h-9 w-auto" />
              <span className="text-[18px] font-semibold tracking-[0.02em]">Priyankar P</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[var(--on-dark-dim)]">
              Founder-led digital product design for SaaS, AI and complex systems.
              Remote-first, working with teams worldwide.
            </p>
          </div>
          {/* Explore */}
          <nav aria-label="Explore">
            <ul className="space-y-2.5 text-sm font-semibold">
              {[
                ['Work', '/work'],
                ['Capabilities', '/capabilities'],
                ['Services', '/services'],
                ['About', '/about'],
                ['Insights', '/insights'],
                ['Contact', '/contact'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="u-link text-[var(--on-dark)]">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {/* Services */}
          <nav aria-label="Services">
            <ul className="space-y-2.5 text-sm font-semibold">
              {[
                ['Product Strategy', '/services/product-strategy'],
                ['SaaS & Enterprise UX', '/services/saas-enterprise-ux'],
                ['AI Product Design', '/services/ai-product-design'],
                ['Design Systems', '/services/design-systems'],
                ['UX Optimisation', '/services/ux-optimisation'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="u-link text-[var(--on-dark)]">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {/* Direct email */}
          <div>
            <address className="not-italic">
              <a href={`mailto:${CONTACT_EMAIL}`} className="u-link inline-block break-all text-sm font-semibold text-[var(--on-dark)]">
                {CONTACT_EMAIL}
              </a>
            </address>
            <p className="mt-6 text-sm leading-relaxed text-[var(--on-dark-dim)]">
              I reply personally, usually within one working day.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--on-dark-line)] py-6 text-[13px] text-[var(--on-dark-dim)]">
          <p>© {new Date().getFullYear()} Priyankar P. All rights reserved.</p>
          <nav className="flex gap-6" aria-label="Legal">
            <Link to="/privacy" className="u-link">Privacy</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
