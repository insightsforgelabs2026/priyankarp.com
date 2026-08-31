import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

const links = [
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'Process', to: '/process' },
  { label: 'About', to: '/about' },
  { label: 'Insights', to: '/insights' },
  { label: 'FAQ', to: '/faq' },
]

export default function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  const navCls = (to: string) =>
    `text-sm font-medium transition-colors hover:text-white ${
      pathname.startsWith(to) ? 'text-white' : 'text-[var(--paper-dim)]'
    }`

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-[rgba(11,11,16,0.82)] backdrop-blur-md">
      <div className="flex items-center justify-between px-5 py-3.5 md:px-10">
        <Link to="/" className="flex items-center gap-3" aria-label="Priyankar P — home">
          <img src="/logo-white.png" alt="Priyankar P logo" className="h-8 w-auto md:h-9" />
          <span className="hidden text-[13px] font-bold uppercase tracking-[0.12em] text-white sm:block">
            Priyankar P
          </span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={navCls(l.to)}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/contact" className="btn-pill !px-5 !py-2.5 !text-[13px]">
            Start a Project
          </Link>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] text-white lg:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-[var(--line)] px-5 py-4 lg:hidden" aria-label="Mobile">
          <ul className="space-y-1">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-3 text-base font-medium ${
                    pathname.startsWith(l.to) ? 'bg-white/5 text-white' : 'text-[var(--paper-dim)]'
                  }`}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
