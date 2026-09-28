import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

const links = [
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'Approach', to: '/approach' },
  { label: 'About', to: '/about' },
  { label: 'FAQ', to: '/faq' },
]

export default function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuBtnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-[rgba(250,249,245,0.94)] backdrop-blur-sm transition-colors ${
        scrolled ? 'border-[var(--border)]' : 'border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1520px] items-center justify-between px-5 md:h-[72px] md:px-10 xl:px-10">
        <Link to="/" className="flex items-center gap-3" aria-label="Priyankar P — home">
          <img src="/logo-blue.png" alt="Priyankar P logo" className="h-8 w-auto md:h-9" />
          <span className="hidden text-[14px] font-extrabold uppercase tracking-[0.14em] text-[var(--ink)] sm:block">
            Priyankar P
          </span>
        </Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={`u-link text-[13px] font-bold uppercase tracking-[0.1em] transition-colors ${
                pathname.startsWith(l.to) ? 'text-[var(--brand)]' : 'text-[var(--ink)] hover:text-[var(--brand)]'
              }`}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/contact" className="btn hidden !px-5 !py-2.5 !text-[13px] sm:inline-flex">
            Start a Project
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
        <nav id="mobile-nav" className="border-t border-[var(--border)] bg-[var(--bg)] px-5 py-4 lg:hidden" aria-label="Mobile">
          <ul className="space-y-1">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={`block border-b border-[var(--border)] py-3.5 text-base font-bold uppercase tracking-[0.06em] ${
                    pathname.startsWith(l.to) ? 'text-[var(--brand)]' : 'text-[var(--ink)]'
                  }`}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-3">
              <NavLink to="/contact" onClick={() => setOpen(false)} className="btn w-full justify-center">
                Start a Project
              </NavLink>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
