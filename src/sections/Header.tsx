import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { Menu } from 'lucide-react'
import { navServices } from '@/data/services'
import { ServiceMark } from '@/components/ServiceMark'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

const links = [
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Process', to: '/process' },
  { label: 'Contact', to: '/contact' },
]

const navCls = (active: boolean, onDark: boolean) =>
  `u-link text-[13px] font-semibold tracking-[0.02em] transition-colors ${
    active
      ? onDark
        ? 'text-[var(--brand-on-dark)]'
        : 'text-[var(--brand)]'
      : onDark
        ? 'text-[var(--on-dark)] hover:text-[var(--brand-on-dark)]'
        : 'text-[var(--ink)] hover:text-[var(--brand)]'
  }`

/** Header — primary nav with a rich Services mega-menu (desktop) / accordion (mobile).
 *  On the homepage the header merges with the dark hero until the visitor scrolls. */
export default function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false) // mobile menu
  const [svcOpen, setSvcOpen] = useState(false) // desktop mega-menu
  const [scrolled, setScrolled] = useState(false)
  const menuBtnRef = useRef<HTMLButtonElement>(null)
  const svcWrapRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const servicesActive = pathname.startsWith('/services')
  // dark-transparent header only over the homepage hero, before scrolling
  const onDark = pathname === '/' && !scrolled && !open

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
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        onDark
          ? 'border-transparent bg-transparent'
          : 'border-[var(--border)] bg-[var(--bg)]'
      }`}
    >
      <div className="mx-auto grid h-16 w-full max-w-[1440px] grid-cols-[1fr_auto] items-center px-5 md:h-[72px] md:px-10">
        <Link to="/" className="flex items-center gap-3 justify-self-start" aria-label="Priyankar P — home">
          <img
            src={onDark ? '/logo-white.png' : '/logo-blue.png'}
            alt="Priyankar P logo"
            className="h-8 w-auto md:h-9"
          />
          <span
            className={`hidden text-[14px] font-semibold tracking-[0.02em] sm:block ${
              onDark ? 'text-[var(--on-dark)]' : 'text-[var(--ink)]'
            }`}
          >
            Priyankar P
          </span>
        </Link>

        {/* Desktop nav */}
        {/* Right cluster: nav + CTA aligned to the right */}
        <div className="flex items-center gap-8 justify-self-end">
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {links.map((l) =>
            l.to === '/services' ? (
              <div
                key={l.to}
                ref={svcWrapRef}
                className="relative self-stretch"
                onMouseEnter={openSvc}
                onMouseLeave={queueCloseSvc}
              >
                <button
                  type="button"
                  className={`${navCls(servicesActive, onDark)} flex h-full items-center gap-1.5`}
                  aria-expanded={svcOpen}
                  aria-controls="services-menu"
                  onClick={() => setSvcOpen(!svcOpen)}
                >
                  Services
                  <svg
                    viewBox="0 0 10 6"
                    className={`block h-1.5 w-2.5 shrink-0 self-center transition-transform duration-300 ${svcOpen ? 'rotate-180' : ''}`}
                    aria-hidden
                  >
                    <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </button>

                {/* Mega-menu panel */}
                <div
                  id="services-menu"
                  className={`absolute left-1/2 top-full z-50 pt-4 text-base leading-normal transition-all duration-300 ease-out ${
                    svcOpen
                      ? 'visible -translate-x-1/2 translate-y-0 opacity-100'
                      : 'invisible -translate-x-1/2 translate-y-2 opacity-0'
                  }`}
                >
                  <div className="w-[min(320px,calc(100vw-3rem))] rounded-[var(--r-xl)] border border-[var(--border-strong)] bg-[var(--surface)] px-6 py-5 shadow-[0_24px_64px_rgba(20,20,16,0.14)]">
                    <ul>
                      {navServices.map((s, i) => (
                        <li key={s.title}>
                          <Link
                            to={s.to}
                            onClick={() => setSvcOpen(false)}
                            className={`group inline-flex items-center gap-2 py-2.5 text-[15px] font-medium text-[var(--ink)] transition-colors duration-300 hover:text-[var(--brand)] ${i > 0 ? 'mt-1' : ''}`}
                          >
                            <span className="underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-300 group-hover:decoration-current">
                              {s.title}
                            </span>
                          </Link>
                        </li>
                      ))}
                      <li className="mt-3 border-t border-[var(--border)] pt-3">
                        <Link
                          to="/services"
                          className="u-link text-[13px] font-semibold text-[var(--brand)]"
                          onClick={() => setSvcOpen(false)}
                        >
                          All services →
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              <NavLink key={l.to} to={l.to} className={navCls(pathname.startsWith(l.to), onDark)}>
                {l.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild size="lg" className="hidden rounded-[var(--r-lg)] text-[13px] font-semibold tracking-[0.02em] lg:inline-flex">
            <Link to="/contact">Start a project</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                ref={menuBtnRef}
                variant="outline"
                size="icon"
                className={`h-11 w-11 lg:hidden ${
                  onDark
                    ? 'border-[var(--on-dark-line)] bg-transparent text-[var(--on-dark)] hover:bg-white/10 hover:text-[var(--on-dark)]'
                    : ''
                }`}
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(360px,90vw)] overflow-y-auto bg-[var(--bg)] p-0">
              <SheetHeader className="border-b border-[var(--border)] px-6 py-5 text-left">
                <SheetTitle className="text-[15px] font-semibold text-[var(--ink)]">Menu</SheetTitle>
              </SheetHeader>
              <nav className="px-6 py-4" aria-label="Mobile">
                <ul className="space-y-1">
                  {links.map((l) =>
                    l.to === '/services' ? (
                      <li key={l.to}>
                        <Accordion type="single" collapsible>
                          <AccordionItem value="services" className="border-b border-[var(--border)]">
                            <AccordionTrigger className={`py-3.5 text-base font-semibold hover:no-underline ${servicesActive ? 'text-[var(--brand)]' : 'text-[var(--ink)]'}`}>
                              Services
                            </AccordionTrigger>
                            <AccordionContent>
                              <ul>
                                {navServices.map((s) => (
                                  <li key={s.title}>
                                    <Link
                                      to={s.to}
                                      onClick={() => setOpen(false)}
                                      className="group flex items-start gap-4 border-b border-[var(--border)] py-4"
                                    >
                                      <ServiceMark mark={s.mark} />
                                      <span>
                                        <span className="block text-[15px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
                                          {s.title}
                                        </span>
                                        <span className="mt-1 block text-[13px] leading-snug text-[var(--text-secondary)]">
                                          {s.desc}
                                        </span>
                                      </span>
                                    </Link>
                                  </li>
                                ))}
                                <li>
                                  <NavLink
                                    to="/services"
                                    onClick={() => setOpen(false)}
                                    className="block py-3.5 text-[13px] font-semibold text-[var(--brand)]"
                                  >
                                    All services →
                                  </NavLink>
                                </li>
                              </ul>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      </li>
                    ) : (
                      <li key={l.to}>
                        <NavLink
                          to={l.to}
                          onClick={() => setOpen(false)}
                          className={`block border-b border-[var(--border)] py-3.5 text-base font-semibold ${
                            pathname.startsWith(l.to) ? 'text-[var(--brand)]' : 'text-[var(--ink)]'
                          }`}
                        >
                          {l.label}
                        </NavLink>
                      </li>
                    ),
                  )}
                  <li className="pt-4">
                    <Button asChild size="lg" className="w-full justify-center">
                      <Link to="/contact" onClick={() => setOpen(false)}>
                        Start a project →
                      </Link>
                    </Button>
                  </li>
                </ul>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
        </div>
      </div>
    </header>
  )
}
