import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { Menu, Moon, Sun } from 'lucide-react'
import { navServices } from '@/data/services'
import { track } from '@/lib/analytics'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'

const links = [
  { label: 'Work', to: '/work' },
  { label: 'Capabilities', to: '/capabilities' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Insights', to: '/insights' },
]

const navCls = (active: boolean, onDark: boolean) =>
  `u-link text-[13px] font-semibold tracking-[0.02em] transition-colors ${
    active
      ? onDark
        ? 'text-[var(--brand-on-dark)]'
        : 'text-[var(--brand-text)]'
      : onDark
        ? 'text-[var(--on-dark)] hover:text-[var(--brand-on-dark)]'
        : 'text-[var(--ink)] hover:text-[var(--brand-text)]'
  }`

/** Header — four nav items (Work, Services, About) plus a Contact button.
 *  On the homepage the header merges with the dark hero until the visitor scrolls. */
export default function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false) // mobile menu
  const [scrolled, setScrolled] = useState(false)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'))
  }, [])

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    document.documentElement.classList.toggle('dark', next)
    try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch {}
  }

  // dark-transparent header only over the homepage hero, before scrolling
  const onDark = pathname === '/' && !scrolled && !open

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close menus on route change (render-time state adjustment, no cascading effect)
  const [prevPath, setPrevPath] = useState(pathname)
  if (prevPath !== pathname) {
    setPrevPath(pathname)
    setOpen(false)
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
        <Link to="/" className="flex items-center gap-3 justify-self-start" aria-label="Priyankar P, home">
          <img
            src={onDark || isDark ? '/logo-white.png' : '/logo-blue.png'}
            alt="Priyankar P logo"
            className="h-8 w-auto md:h-9"
          />
          <span
            className={`hidden text-[18px] font-semibold tracking-[0.02em] sm:block ${
              onDark ? 'text-[var(--on-dark)]' : 'text-[var(--ink)]'
            }`}
          >
            Priyankar P
          </span>
        </Link>

        <div className="flex items-center gap-8 justify-self-end">
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
            <NavigationMenu>
              <NavigationMenuList className="gap-6">
                {links.map((l) =>
                  l.to === '/services' ? (
                    <NavigationMenuItem key={l.to}>
                      <NavigationMenuTrigger
                        className={`h-auto rounded-sm bg-transparent px-0 py-0 text-[13px] font-semibold tracking-[0.02em] hover:bg-transparent focus:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] data-[state=open]:bg-transparent ${
                          onDark
                            ? 'text-[var(--on-dark)] hover:text-[var(--brand-on-dark)] data-[state=open]:text-[var(--brand-on-dark)]'
                            : pathname.startsWith('/services')
                              ? 'text-[var(--brand-text)]'
                              : 'text-[var(--ink)] hover:text-[var(--brand-text)]'
                        }`}
                      >
                        Services
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <ul className="w-[min(340px,calc(100vw-3rem))] rounded-[12px] border border-[var(--border)] bg-[var(--bg)] p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
                          {navServices.map((svc) => (
                            <li key={svc.title}>
                              <NavigationMenuLink asChild>
                                <Link
                                  to={svc.to}
                                  className="group flex items-center justify-between gap-3 rounded-[8px] px-4 py-3 text-[16px] font-semibold tracking-[-0.01em] text-[var(--ink)] transition-colors duration-150 hover:bg-[var(--surface)] hover:text-[var(--brand-text)] focus-visible:text-[var(--brand-text)]"
                                >
                                  {svc.title}
                                </Link>
                              </NavigationMenuLink>
                            </li>
                          ))}
                        </ul>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  ) : (
                    <NavigationMenuItem key={l.to}>
                      <NavigationMenuLink asChild>
                        <NavLink to={l.to} className={navCls(pathname.startsWith(l.to), onDark)}>
                          {l.label}
                        </NavLink>
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  ),
                )}
              </NavigationMenuList>
            </NavigationMenu>
          </nav>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              className={`h-11 w-11 ${
                onDark
                  ? 'border-white/30 bg-transparent text-[var(--on-dark)] hover:bg-white/10 hover:text-white'
                  : ''
              }`}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={isDark}
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button asChild size="lg" className="hidden rounded-[var(--r-lg)] text-[13px] font-semibold tracking-[0.02em] lg:inline-flex">
              <Link to="/contact" onClick={() => track('CTA', { type: 'primary', location: 'header' })}>Start a project</Link>
            </Button>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className={`h-11 w-11 lg:hidden ${
                    onDark
                      ? 'border-white/30 bg-transparent text-[var(--on-dark)] hover:bg-white/10 hover:text-white'
                      : ''
                  }`}
                  aria-label="Open menu"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[min(360px,90vw)] overflow-y-auto p-0">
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
                              <AccordionTrigger className="py-3.5 text-base font-semibold hover:no-underline">
                                Services
                              </AccordionTrigger>
                              <AccordionContent>
                                <ul>
                                  {navServices.map((svc) => (
                                    <li key={svc.title}>
                                      <Link
                                        to={svc.to}
                                        onClick={() => setOpen(false)}
                                        className="flex min-h-[48px] items-center justify-between gap-3 border-b border-[var(--border)] text-[15px] font-semibold tracking-[-0.01em] text-[var(--ink)] transition-colors hover:text-[var(--brand-text)]"
                                      >
                                        {svc.title}
                                      </Link>
                                    </li>
                                  ))}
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
                              pathname.startsWith(l.to) ? 'text-[var(--brand-text)]' : 'text-[var(--ink)]'
                            }`}
                          >
                            {l.label}
                          </NavLink>
                        </li>
                      ),
                    )}
                    <li className="pt-4">
                      <Button asChild size="lg" className="w-full justify-center">
                        <Link
                          to="/contact"
                          onClick={() => {
                            track('CTA', { type: 'primary', location: 'header' })
                            setOpen(false)
                          }}
                        >
                          Start a project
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
