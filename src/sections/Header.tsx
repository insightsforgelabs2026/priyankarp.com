import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { services } from '@/data/services'
import { ServiceMark } from '@/components/ServiceMark'

const links = [
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'Approach', to: '/approach' },
  { label: 'About', to: '/about' },
  { label: 'FAQ', to: '/faq' },
]

const navCls = (active: boolean) =>
  `u-link text-[13px] font-bold uppercase tracking-[0.1em] transition-colors ${
    active ? 'text-[var(--brand)]' : 'text-[var(--ink)] hover:text-[var(--brand)]'
  }`

/** Header — primary nav with a rich Services mega-menu (desktop) / accordion (mobile). */
export default function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false) // mobile menu
  const [svcOpen, setSvcOpen] = useState(false) // desktop mega-menu
  const [svcMobile, setSvcMobile] = useState(false) // mobile accordion
  const [scrolled, setScrolled] = useState(false)
  const menuBtnRef = useRef<HTMLButtonElement>(null)
  const svcWrapRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const servicesActive = pathname.startsWith('/services')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close menus on route change (render-time state adjustment — no cascading effect)
  const [prevPath, setPrevPath] = useState(pathname)
  if (prevPath !== pathname) {
    setPrevPath(pathname)
    setOpen(false)
    setSvcOpen(false)
  }

  // Esc closes whichever menu is open
  useEffect(() => {
    if (!open && !svcOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSvcOpen(false)
        setOpen(false)
        menuBtnRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, svcOpen])

  // click outside closes the mega-menu
  useEffect(() => {
    if (!svcOpen) return
    const onDown = (e: MouseEvent) => {
      if (svcWrapRef.current && !svcWrapRef.current.contains(e.target as Node)) setSvcOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [svcOpen])

  // hover intent — small delay before closing so the pointer can travel into the panel
  const openSvc = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setSvcOpen(true)
  }
  const queueCloseSvc = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setSvcOpen(false), 140)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-[rgba(250,249,245,0.94)] backdrop-blur-sm transition-colors ${
        scrolled || svcOpen ? 'border-[var(--border)]' : 'border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1520px] items-center justify-between px-5 md:h-[72px] md:px-10 xl:px-10">
        <Link to="/" className="flex items-center gap-3" aria-label="Priyankar P — home">
          <img src="/logo-blue.png" alt="Priyankar P logo" className="h-8 w-auto md:h-9" />
          <span className="hidden text-[14px] font-extrabold uppercase tracking-[0.14em] text-[var(--ink)] sm:block">
            Priyankar P
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {links.map((l) =>
            l.to === '/services' ? (
              <div
                key={l.to}
                ref={svcWrapRef}
                className="relative"
                onMouseEnter={openSvc}
                onMouseLeave={queueCloseSvc}
              >
                <button
                  type="button"
                  className={`${navCls(servicesActive)} inline-flex items-center gap-1.5`}
                  aria-expanded={svcOpen}
                  aria-controls="services-menu"
                  onClick={() => setSvcOpen(!svcOpen)}
                >
                  Services
                  <svg
                    viewBox="0 0 10 6"
                    className={`h-1.5 w-2.5 transition-transform duration-300 ${svcOpen ? 'rotate-180' : ''}`}
                    aria-hidden
                  >
                    <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </button>

                {/* Mega-menu panel */}
                <div
                  id="services-menu"
                  className={`absolute left-1/2 top-full z-50 pt-4 transition-all duration-300 ease-out ${
                    svcOpen
                      ? 'visible -translate-x-1/2 translate-y-0 opacity-100'
                      : 'invisible -translate-x-1/2 translate-y-2 opacity-0'
                  }`}
                >
                  <div className="w-[min(880px,calc(100vw-3rem))] rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_24px_64px_rgba(16,16,24,0.14)] md:p-7">
                    <div className="flex items-baseline justify-between border-b border-[var(--border)] pb-4">
                      <p className="t-meta text-[var(--text-muted)]">Services</p>
                      <Link
                        to="/services"
                        className="u-link text-[13px] font-bold text-[var(--brand)]"
                        onClick={() => setSvcOpen(false)}
                      >
                        All services →
                      </Link>
                    </div>
                    <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link
                            to={`/services/${s.slug}`}
                            onClick={() => setSvcOpen(false)}
                            className="group flex items-start gap-4 rounded-[12px] p-4 transition-colors duration-300 hover:bg-[var(--bg)]"
                          >
                            <ServiceMark mark={s.mark} />
                            <span>
                              <span className="flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.01em] text-[var(--ink)] transition-colors group-hover:text-[var(--brand)]">
                                {s.title}
                                <span
                                  className="text-[var(--brand)] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                                  aria-hidden
                                >
                                  →
                                </span>
                              </span>
                              <span className="mt-1 block text-[13px] leading-snug text-[var(--text-secondary)]">
                                {s.tagline}
                              </span>
                            </span>
                          </Link>
                        </li>
                      ))}
                      {/* Ways-to-work tile — rounds the 3×2 grid out with genuine WaysToWork content */}
                      <li>
                        <Link
                          to="/contact"
                          onClick={() => setSvcOpen(false)}
                          className="group flex h-full flex-col justify-between rounded-[12px] border border-[var(--border)] bg-[var(--bg)] p-4 transition-colors duration-300 hover:border-[var(--brand)] hover:bg-[var(--brand-tint)]"
                        >
                          <span>
                            <span className="t-meta text-[var(--brand)]">Engagement</span>
                            <span className="mt-2 block text-[15px] font-extrabold tracking-[-0.01em] text-[var(--ink)]">
                              UX Audit · Project · Design Partner
                            </span>
                          </span>
                          <span className="mt-3 block text-[13px] font-bold text-[var(--brand)]">
                            Start a Project →
                          </span>
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              <NavLink key={l.to} to={l.to} className={navCls(pathname.startsWith(l.to))}>
                {l.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/contact" className="btn hidden !px-5 !py-2.5 !text-[13px] sm:inline-flex">
            Start a Project
          </Link>
          <button
            ref={menuBtnRef}
            className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-[var(--border-strong)] text-[var(--ink)] lg:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {open && (
        <nav id="mobile-nav" className="max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-[var(--border)] bg-[var(--bg)] px-5 py-4 lg:hidden" aria-label="Mobile">
          <ul className="space-y-1">
            {links.map((l) =>
              l.to === '/services' ? (
                <li key={l.to}>
                  <button
                    type="button"
                    className={`flex w-full items-center justify-between border-b border-[var(--border)] py-3.5 text-left text-base font-bold uppercase tracking-[0.06em] ${
                      servicesActive ? 'text-[var(--brand)]' : 'text-[var(--ink)]'
                    }`}
                    aria-expanded={svcMobile}
                    aria-controls="mobile-services"
                    onClick={() => setSvcMobile(!svcMobile)}
                  >
                    Services
                    <svg
                      viewBox="0 0 10 6"
                      className={`h-2 w-3 transition-transform duration-300 ${svcMobile ? 'rotate-180' : ''}`}
                      aria-hidden
                    >
                      <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  </button>
                  <div
                    id="mobile-services"
                    className={`grid transition-all duration-300 ease-out ${
                      svcMobile ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <ul className="overflow-hidden">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link
                            to={`/services/${s.slug}`}
                            onClick={() => setOpen(false)}
                            className="group flex items-start gap-4 border-b border-[var(--border)] py-4"
                          >
                            <ServiceMark mark={s.mark} />
                            <span>
                              <span className="block text-[15px] font-extrabold tracking-[-0.01em] text-[var(--ink)]">
                                {s.title}
                              </span>
                              <span className="mt-1 block text-[13px] leading-snug text-[var(--text-secondary)]">
                                {s.tagline}
                              </span>
                            </span>
                          </Link>
                        </li>
                      ))}
                      <li>
                        <NavLink
                          to="/services"
                          onClick={() => setOpen(false)}
                          className="block py-3.5 text-[13px] font-bold text-[var(--brand)]"
                        >
                          All services →
                        </NavLink>
                      </li>
                    </ul>
                  </div>
                </li>
              ) : (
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
              ),
            )}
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
