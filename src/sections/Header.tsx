import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

const links = [
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Insights', to: '/insights' },
]

export default function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuBtnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Escape closes the mobile menu and returns focus to the trigger
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuBtnRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  // menu items close the menu on click (onClick below), so no route-watch effect is needed

  const navCls = (to: string) =>
    `nav-link text-[13px] font-bold uppercase tracking-[0.08em] transition-colors hover:text-[var(--ink)] ${
      pathname.startsWith(to) ? 'text-[var(--ink)]' : 'text-[var(--ink)]'
    }`

  return (
    <header className="site-header px-5 md:px-12" data-scrolled={scrolled}>
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-3" aria-label="Priyankar P — home">
          <img src="/logo-blue.png" alt="Priyankar P logo" className="h-9 w-auto md:h-11" />
          <span className="hidden text-[15px] font-bold uppercase tracking-[0.14em] text-[var(--ink)] sm:block" style={{ fontFamily: "'Sora', sans-serif" }}>
            PRIYANKAR P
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
          <Link to="/contact" className="btn-pill !px-5 !py-2.5 !text-[13px] tracking-[0.02em]">
            Start a project <span aria-hidden>→</span>
          </Link>
          <button
            ref={menuBtnRef}
            className="flex h-11 w-11 items-center justify-center border border-[var(--border-strong)] text-[var(--ink)] lg:hidden"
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
        <nav id="mobile-nav" className="border-t border-[var(--line)] bg-white py-4 lg:hidden" aria-label="Mobile">
          <ul className="space-y-1">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={`block border-b border-[var(--line)] px-1 py-3.5 text-base font-bold uppercase tracking-[0.06em] ${
                    pathname.startsWith(l.to) ? 'text-[var(--ink)]' : 'text-[var(--ink)]'
                  }`}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-2">
              <NavLink
                to="/contact"
                onClick={() => setOpen(false)}
                className="btn-pill w-full justify-center !text-[13px] tracking-[0.02em]"
              >
                Start a project <span aria-hidden>→</span>
              </NavLink>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
