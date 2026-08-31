import { useEffect, useState } from 'react'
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
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navCls = (to: string) =>
    `nav-link text-[13px] font-bold uppercase tracking-[0.08em] transition-colors hover:text-[var(--blue)] ${
      pathname.startsWith(to) ? 'text-[var(--blue)]' : 'text-[var(--ink)]'
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-[rgba(255,255,255,0.88)] backdrop-blur-md transition-[border-color,box-shadow] duration-300 ${
        scrolled
          ? 'border-[var(--border)] shadow-[0_1px_24px_rgba(16,16,24,0.07)]'
          : 'border-[var(--line)] shadow-none'
      }`}
    >
      <div className="flex items-center justify-between px-5 py-4 md:px-10">
        <Link to="/" className="flex items-center gap-3.5" aria-label="Priyankar P — home">
          <img src="/logo-blue.png" alt="Priyankar P logo" className="h-11 w-auto md:h-14" />
          <span className="hidden text-[15px] font-extrabold uppercase tracking-[0.16em] text-[var(--ink)] sm:block md:text-base">
            Priyankar P
          </span>
        </Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={navCls(l.to)}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/contact" className="btn-pill !px-5 !py-2.5 !text-[13px] uppercase tracking-[0.06em]">
            Start a Project
          </Link>
          <button
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--ink)] lg:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="border-t border-[var(--line)] bg-white px-5 py-4 lg:hidden" aria-label="Mobile">
          <ul className="space-y-1">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-3 text-base font-bold uppercase tracking-[0.06em] ${
                    pathname.startsWith(l.to) ? 'bg-[var(--brand-subtle)] text-[var(--blue)]' : 'text-[var(--ink)]'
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
