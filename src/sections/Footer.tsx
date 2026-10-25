import { Link } from 'react-router'
import { CONTACT_EMAIL } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="bg-[var(--bg-dark)] text-[var(--on-dark)]">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 md:px-10 md:pt-20">
        {/* Colophon — oversized wordmark as the deliberate conclusion */}
        <div className="border-b border-[var(--on-dark-line)] pb-10 md:pb-14">
          <p className="t-meta text-[var(--brand-on-dark)]">Independent product design studio</p>
          <Link to="/contact" className="group mt-6 block" aria-label="Book a Strategy Call">
            <p className="t-page max-w-4xl transition-colors group-hover:text-[var(--brand-on-dark)]">
              One senior designer. Your product, easier to use.
            </p>
            <p className="u-link mt-6 inline-block text-sm font-semibold text-[var(--on-dark)]">
              Book a Strategy Call →
            </p>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-10 py-12 md:grid-cols-12 md:py-14">
          <div className="md:col-span-5">
            <Link to="/" className="flex items-center gap-3" aria-label="Priyankar P — home">
              <img src="/logo-white.png" alt="Priyankar P logo" className="h-9 w-auto" />
              <span className="text-[14px] font-semibold uppercase tracking-[0.14em]">Priyankar P</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--on-dark-dim)]">
              Independent product design studio — SaaS, enterprise and AI products. Principal-led:
              you work directly with the person doing the design.
            </p>
          </div>
          <nav className="md:col-span-2" aria-labelledby="f-studio">
            <h4 id="f-studio" className="t-meta text-[var(--on-dark-dim)]">Explore</h4>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              {[
                ['About', '/about'],
                ['Work', '/work'],
                ['Services', '/services'],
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
          <nav className="md:col-span-3" aria-labelledby="f-quick">
            <h4 id="f-quick" className="t-meta text-[var(--on-dark-dim)]">Services</h4>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              {[
                ['Product Design', '/services/product-design'],
                ['AI/ML Experience', '/services/ai-ml-experience'],
                ['UX Design & Audit', '/services/ux-design-audit'],
                ['2-Week UX Diagnostic', '/services/ux-diagnostic'],
                ['Design Systems', '/services/design-systems'],
                ['SaaS Branding', '/services/saas-branding'],
                ['Website Design & Development', '/services/website-design-development'],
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
              <a href={`mailto:${CONTACT_EMAIL}`} className="u-link mt-4 inline-block break-all text-sm font-semibold text-[var(--on-dark)]">
                {CONTACT_EMAIL}
              </a>
            </address>
            <p className="mt-6 text-sm text-[var(--on-dark-dim)]">
              Remote-first, working with product teams worldwide.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--on-dark-line)] py-6 text-[13px] text-[var(--on-dark-dim)]">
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
