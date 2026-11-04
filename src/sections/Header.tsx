import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { Menu } from 'lucide-react'
import { navServices } from '@/data/services'
import { ServiceMark } from '@/components/ServiceMark'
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
  { label: 'Services', to: '/services' },
  { label: 'Process', to: '/process' },
  { label: 'About', to: '/about' },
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
  const [scrolled, setScrolled] = useState(false)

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
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          <NavigationMenu>
            <NavigationMenuList className="gap-6">
              {links.map((l) =>
                l.to === '/services' ? (
                  <NavigationMenuItem key={l.to}>
                    <NavigationMenuTrigger
                      className={`h-auto bg-transparent px-0 py-0 text-[13px] font-semibold tracking-[0.02em] hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent ${
                        onDark
                          ? 'text-[var(--on-dark)] hover:text-[var(--brand-on-dark)] data-[state=open]:text-[var(--brand-on-dark)]'
                          : pathname.startsWith('/services')
                            ? 'text-[var(--brand)]'
                            : 'text-[var(--ink)] hover:text-[var(--brand)]'
                      }`}
                    >
                      Services
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="w-[min(560px,calc(100vw-3rem))] px-5 py-4">
                        <ul className="grid grid-cols-2 gap-x-6">
                          {navServices.map((s, i) => (
                            <li
                              key={s.title}
                              className={i === 0 ? 'col-span-2 border-b border-[var(--border)] pb-2.5' : 'border-b border-[var(--border)] py-2.5'}
                            >
                              <NavigationMenuLink asChild>
                                <Link to={s.to} className="group flex items-baseline justify-between gap-3 transition-colors duration-200">
                                  <span className={i === 0 ? 'block' : 'block pt-0.5'}>
                                    <span className={`block font-semibold tracking-[-0.01em] text-[var(--ink)] transition-colors duration-200 group-hover:text-[var(--brand)] ${i === 0 ? 'text-[16px]' : 'text-[13.5px]'}`}>
                                      {s.title}
                                    </span>
                                    {i === 0 && (
                                      <span className="mt-0.5 block text-[12.5px] leading-snug text-[var(--text-secondary)]">{s.desc}</span>
                                    )}
                                  </span>
                                  <span
                                    aria-hidden
                                    className="shrink-0 text-[var(--brand)] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                                  >
                                    →
                                  </span>
                                </Link>
                              </NavigationMenuLink>
                            </li>
                          ))}
                        </ul>
                        <div className="pt-3">
                          <NavigationMenuLink asChild>
                            <Link to="/services" className="u-link text-[13px] font-semibold text-[var(--brand)]">
                              All services →
                            </Link>
                          </NavigationMenuLink>
                        </div>
                      </div>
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
          <Button asChild size="lg" className="hidden rounded-[var(--r-lg)] text-[13px] font-semibold tracking-[0.02em] lg:inline-flex">
            <Link to="/contact">Start a project</Link>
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
