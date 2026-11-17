import { Link } from 'react-router'
import { CONTACT_EMAIL } from '@/lib/site'

const links = [
  ['Work', '/work'],
  ['Services', '/services'],
  ['About', '/about'],
  ['Contact', '/contact'],
] as const

const serviceLinks = [
  ['2-Week UX Diagnostic', '/services/ux-diagnostic'],
  ['Product Design', '/services/product-design'],
  ['UX Design & Audit', '/services/ux-design-audit'],
  ['Websites & Brand Design', '/services/website-design-development'],
] as const

/** Footer — one sentence and the same four links as the navigation. */
export default function Footer() {
  return (
    <footer className="bg-[var(--bg-dark)] text-[var(--on-dark)]">
      <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-10 md:py-16">
        <p className="max-w-xl text-base leading-relaxed text-[var(--on-dark-dim)]">
          Solo product designer for SaaS and enterprise products. Remote-first, working with teams worldwide.
        </p>
        <nav className="mt-8" aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold">
            {links.map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="u-link text-[var(--on-dark)]">
                  {label}
                </Link>
              </li>
            ))}
            {serviceLinks.map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="u-link text-[var(--on-dark-dim)]">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="u-link text-[var(--on-dark-dim)]">
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
        </nav>
        <p className="mt-10 border-t border-[var(--on-dark-line)] pt-6 text-[13px] text-[var(--on-dark-dim)]">
          © {new Date().getFullYear()} Priyankar P. All rights reserved.{' '}
          <Link to="/privacy" className="u-link">Privacy</Link>
        </p>
      </div>
    </footer>
  )
}
