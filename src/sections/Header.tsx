import { Link, NavLink, useLocation } from 'react-router'
import { mailto } from '@/lib/site'

const links = [
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'Studio', to: '/studio' },
  { label: 'Contact', to: '/contact' },
]

export default function Header() {
  const { pathname } = useLocation()
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-[rgba(5,7,15,0.72)] backdrop-blur-md">
      <div className="flex items-center justify-between px-5 py-3.5 md:px-10">
        <Link to="/" data-cursor="HOME" className="flex items-center gap-3">
          <img src="/logo-white.png" alt="PRP Design Studio" className="h-8 w-auto md:h-9" />
          <span className="hidden font-mono2 text-[10px] leading-tight text-white sm:block">
            Priyankar P
            <br />
            <span className="text-[var(--paper-dim)]">Design Studio</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={`text-sm font-light transition-colors hover:text-white ${
                pathname.startsWith(l.to) ? 'text-white' : 'text-[var(--paper-dim)]'
              }`}
            >
              <span className={pathname.startsWith(l.to) ? 'grad-text' : ''}>{l.label}</span>
            </NavLink>
          ))}
        </nav>
        <a href={mailto('Project enquiry')} data-cursor="Send" className="btn-pill !py-2.5 !text-[13px]">
          Send Enquiry <span aria-hidden>→</span>
        </a>
      </div>
      {/* mobile nav */}
      <nav className="flex items-center gap-5 overflow-x-auto border-t border-[var(--line)] px-5 py-2.5 md:hidden">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            className={`whitespace-nowrap font-mono2 text-[10px] uppercase tracking-[0.1em] ${
              pathname.startsWith(l.to) ? 'grad-text' : 'text-[var(--paper-dim)]'
            }`}
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
