'use client'

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { BrandMark } from '@/components/BrandMark'
import { useMediaQuery, useReducedMotion } from '@/hooks/useMotionPrefs'

/* Shared header for every page. Links are real URLs, so they work from any page. */

type NavItem = { title: string; href: string }

/** A case study shown inside the navbar's Case Studies menu. */
export type FeaturedCase = {
  slug: string
  title: string
  industry: string
  category: string
}

/** A service as the Services menu lists it. */
export type NavService = { slug: string; name: string; note: string }
export type NavServices = { ai: NavService[]; web: NavService[] }

const CASES_HREF = '/case-studies'
const SERVICES_HREF = '/services'
const COMPANY_HREF = '/about'

const NAV_ITEMS: NavItem[] = [
  { title: 'SERVICES', href: SERVICES_HREF },
  { title: 'CASE STUDIES', href: CASES_HREF },
  { title: 'PROCESS', href: '/process' },
  { title: 'PRICING', href: '/pricing' },
  { title: 'BLOG', href: '/blog' },
  { title: 'COMPANY', href: COMPANY_HREF },
]

/** The pages behind the Company menu. Its label links to the first one. */
const COMPANY_PAGES: (NavItem & { note: string })[] = [
  { title: 'About', href: '/about', note: 'Who we are and where we work' },
  { title: 'Technology', href: '/technology', note: 'The stack we build on' },
  { title: 'FAQ', href: '/faq', note: 'What buyers ask, answered plainly' },
  { title: 'Contact', href: '/contact', note: 'Email, LinkedIn and the booking form' },
]

const CTA = { label: 'Book a discovery call', href: '/strategy-call' }

const CHARS = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

/* Scrambles the label into place on hover */
function DecryptEffect({ text }: { text: string }) {
  const [decodedText, setDecodedText] = useState(text)

  useEffect(() => {
    let iteration = 0
    const interval = setInterval(() => {
      iteration += 0.5
      setDecodedText(
        text
          .split('')
          .map((letter, index) => (index < iteration ? letter : CHARS[Math.floor(Math.random() * CHARS.length)]))
          .join(''),
      )
      if (iteration >= text.length) clearInterval(interval)
    }, 1000 / 24)
    return () => clearInterval(interval)
  }, [text])

  return <span className="inline-block font-medium">{decodedText}</span>
}

/**
 * A nav label whose box never changes size. The real label, invisible, sets the width; the
 * visible text is laid over it and clipped to that box. So the scramble (whose random letters
 * are often wider than the word) cannot push its neighbours, or the menu hanging below it, around.
 */
function StableLabel({ text, scramble }: { text: string; scramble: boolean }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span aria-hidden="true" className="invisible font-medium">
        {text}
      </span>
      <span className="absolute inset-0 overflow-hidden">
        {scramble ? <DecryptEffect text={text} /> : <span className="font-medium">{text}</span>}
      </span>
    </span>
  )
}

function isActive(pathname: string, href: string) {
  if (href.includes('#')) return false
  return pathname === href || pathname.startsWith(`${href}/`)
}

function NavbarItem({ item, active, animate }: { item: NavItem; active: boolean; animate: boolean }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link
      href={item.href}
      aria-current={active ? 'page' : undefined}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative whitespace-nowrap transition-colors ${active ? 'text-white' : 'text-white/80 hover:text-white'}`}
    >
      <StableLabel text={item.title} scramble={isHovered && animate} />
      {active && <span aria-hidden="true" className="absolute -bottom-1.5 left-0 right-0 h-px bg-violet-300/70" />}
    </Link>
  )
}

/**
 * How the visitor last acted: mouse, touch (or pen), or keyboard. The header keeps this up to date
 * from one set of document listeners. A touch screen has no hover, and the mouse events a browser
 * invents after a tap must not open or close a panel, so the dropdowns ask this before reacting.
 */
let lastInput: 'mouse' | 'touch' | 'key' = 'mouse'

/** Lets a link inside an open panel close that panel when it is followed. */
const CloseMenu = createContext<() => void>(() => {})

/**
 * A nav link that also opens a panel, on hover or keyboard focus. The label stays a plain link,
 * so a click (or a tap, where there is no hover) goes straight to the section's main page.
 * Only one panel is open at a time: the header owns which.
 *   - plain: text with a small chevron
 *   - pill: the promoted Case Studies style, with a pulsing dot and a count
 */
function Dropdown({
  id,
  item,
  active,
  animate,
  open,
  setOpen,
  variant = 'plain',
  count,
  panelClassName,
  children,
}: {
  id: string
  item: NavItem
  active: boolean
  animate: boolean
  open: boolean
  setOpen: (open: boolean) => void
  variant?: 'plain' | 'pill'
  count?: number
  panelClassName: string
  children: ReactNode
}) {
  const [isHovered, setIsHovered] = useState(false)
  const linkRef = useRef<HTMLAnchorElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  // After Escape, focus goes back to the link; that focus must not open the panel again.
  const dismissed = useRef(false)
  // On a touch screen there is no hover: the first tap on the label opens the panel, the second follows the link.
  const onLinkClick = (e: React.MouseEvent) => {
    if (lastInput !== 'touch') return
    if (open) {
      setOpen(false)
    } else {
      e.preventDefault()
      setOpen(true)
    }
  }

  // Following a link in the panel closes it at once; the header also closes every panel when the
  // page changes (the pointer and the focus are both still inside it when the new page arrives).
  const follow = () => {
    dismissed.current = true
    setOpen(false)
  }

  return (
    <div
      className="relative"
      data-menu-root
      onMouseEnter={() => {
        if (lastInput !== 'touch') setOpen(true)
      }}
      onMouseLeave={() => {
        if (lastInput !== 'touch') setOpen(false)
      }}
      onFocus={() => {
        if (!dismissed.current && lastInput !== 'touch') setOpen(true)
      }}
      onBlur={(e) => {
        if (e.currentTarget.contains(e.relatedTarget as Node | null)) return
        dismissed.current = false
        setOpen(false)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          dismissed.current = true
          setOpen(false)
          linkRef.current?.focus()
        }
        // Down arrow on the link opens the panel (again) and steps into it
        if (e.key === 'ArrowDown' && e.target === linkRef.current) {
          e.preventDefault()
          dismissed.current = false
          setOpen(true)
          requestAnimationFrame(() => panelRef.current?.querySelector<HTMLAnchorElement>('a')?.focus())
        }
      }}
    >
      {variant === 'pill' ? (
        <Link
          ref={linkRef}
          href={item.href}
          aria-current={active ? 'page' : undefined}
          aria-expanded={open}
          aria-controls={id}
          onClick={onLinkClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={`relative inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border py-2 pl-3.5 pr-3 transition-colors ${
            open || active ? 'border-white/35 bg-white/[0.09] text-white' : 'border-white/15 bg-white/[0.04] text-white/90 hover:text-white'
          }`}
        >
          <span aria-hidden="true" className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-violet-300 opacity-70 motion-safe:animate-ping" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-violet-300" />
          </span>
          <StableLabel text={item.title} scramble={isHovered && animate} />
          {count !== undefined && (
            <span className="rounded-full bg-white/10 px-1.5 py-0.5 font-mono text-[0.68rem] leading-none tracking-normal text-white/75">
              <span className="sr-only">, </span>
              {String(count).padStart(2, '0')}
              <span className="sr-only"> published</span>
            </span>
          )}
        </Link>
      ) : (
        <Link
          ref={linkRef}
          href={item.href}
          aria-current={active ? 'page' : undefined}
          aria-expanded={open}
          aria-controls={id}
          onClick={onLinkClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={`relative inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
            open || active ? 'text-white' : 'text-white/80 hover:text-white'
          }`}
        >
          <StableLabel text={item.title} scramble={isHovered && animate} />
          <svg
            width="9"
            height="6"
            viewBox="0 0 9 6"
            fill="none"
            aria-hidden="true"
            className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          >
            <path d="M1 1l3.5 3.5L8 1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {active && <span aria-hidden="true" className="absolute -bottom-1.5 left-0 right-0 h-px bg-violet-300/70" />}
        </Link>
      )}

      {/* The top padding bridges the gap to the link, so the pointer can travel down into the panel */}
      <div ref={panelRef} id={id} hidden={!open} className={`absolute top-full z-10 pt-4 ${panelClassName}`}>
        <div className="rounded-2xl border border-white/10 bg-bg-dark/95 p-3 normal-case tracking-normal shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
          <CloseMenu.Provider value={follow}>{children}</CloseMenu.Provider>
        </div>
      </div>
    </div>
  )
}

const PANEL_LINK =
  'rounded-xl transition-colors hover:bg-white/[0.06] focus-visible:bg-white/[0.06]'
const PANEL_FOOT =
  'flex items-center justify-between rounded-xl px-4 py-3 text-[0.8rem] font-medium tracking-[0.04em] text-white/80 transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:bg-white/[0.06]'
const PANEL_LABEL = 'px-4 pb-1.5 pt-2.5 font-mono text-[0.66rem] uppercase tracking-[0.1em] text-violet-200/85'

/** Every system we build, in its two groups, each with what it is made of. */
function ServicesPanel({ services }: { services: NavServices }) {
  const follow = useContext(CloseMenu)
  const groups = [
    { label: 'AI systems', items: services.ai },
    { label: 'Web engineering', items: services.web },
  ]
  return (
    <>
      <div className="grid grid-cols-[1fr_1.12fr] gap-1.5">
        {groups.map((group) => (
          <div key={group.label}>
            <p className={PANEL_LABEL}>{group.label}</p>
            <ul>
              {group.items.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`${SERVICES_HREF}/${service.slug}`}
                    onClick={follow}
                    className={`flex flex-col px-4 py-2.5 ${PANEL_LINK}`}
                  >
                    <span className="text-[0.95rem] leading-snug text-white">{service.name}</span>
                    <span className="mt-1 font-mono text-[0.62rem] uppercase leading-snug tracking-[0.08em] text-white/65">{service.note}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-1.5 grid grid-cols-2 gap-1.5 border-t border-white/10 pt-1.5">
        <Link href={SERVICES_HREF} onClick={follow} className={PANEL_FOOT}>
          <span>ALL {services.ai.length + services.web.length} SERVICES</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
        <Link href="/process" onClick={follow} className={PANEL_FOOT}>
          <span>HOW WE WORK</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </>
  )
}

/** The featured case studies, each with one figure. */
function CasesPanel({ cases, total }: { cases: FeaturedCase[]; total: number }) {
  const follow = useContext(CloseMenu)
  return (
    <>
      <ul className="grid grid-cols-3 gap-1.5">
        {cases.map((c) => (
          <li key={c.slug}>
            <Link href={`${CASES_HREF}/${c.slug}`} onClick={follow} className={`flex h-full flex-col p-4 ${PANEL_LINK}`}>
              <span className="font-mono text-[0.66rem] uppercase tracking-[0.1em] text-violet-200/85">{c.industry}</span>
              <span className="mb-4 mt-2.5 font-display text-[1.2rem] leading-[1.14] text-white">{c.title}</span>
              <span className="mt-auto flex items-center gap-2 border-t border-white/10 pt-3.5 text-[0.74rem] leading-snug text-white/65">
                Read the case study <ArrowUpRight size={13} aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link href={CASES_HREF} onClick={follow} className={`mt-1.5 ${PANEL_FOOT}`}>
        <span>ALL {total} CASE STUDIES</span>
        <ArrowUpRight size={15} aria-hidden="true" />
      </Link>
    </>
  )
}

/** About, Technology, FAQ and Contact, each with a line saying what is there. */
function CompanyPanel({ pathname }: { pathname: string }) {
  const follow = useContext(CloseMenu)
  return (
    <ul>
      {COMPANY_PAGES.map((page) => (
        <li key={page.href}>
          <Link
            href={page.href}
            onClick={follow}
            aria-current={isActive(pathname, page.href) ? 'page' : undefined}
            className={`flex flex-col px-4 py-2.5 ${PANEL_LINK}`}
          >
            <span className="text-[0.95rem] text-white">{page.title}</span>
            <span className="mt-0.5 text-[0.78rem] leading-snug text-white/65">{page.note}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

function CtaButton({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      href={CTA.href}
      onClick={onNavigate}
      className="relative inline-flex items-center text-sm font-medium rounded-full h-12 p-1 ps-6 pe-14 group transition-all duration-500 hover:ps-14 hover:pe-6 w-fit overflow-hidden bg-primary text-primary-foreground whitespace-nowrap"
    >
      <span className="relative z-10 transition-all duration-500">{CTA.label}</span>
      <span
        aria-hidden="true"
        className="absolute right-1 w-10 h-10 bg-background text-foreground rounded-full flex items-center justify-center transition-all duration-500 group-hover:right-[calc(100%-44px)] group-hover:rotate-45"
      >
        <ArrowUpRight size={16} />
      </span>
    </Link>
  )
}

function MenuIcon({ isOpen }: { isOpen: boolean }) {
  return isOpen ? (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
      <path d="M1 1H17M1 6H17M1 11H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function SiteHeader({
  featuredCases,
  caseCount,
  services,
}: { featuredCases?: FeaturedCase[]; caseCount?: number; services?: NavServices } = {}) {
  const pathname = usePathname()
  const showCases = Boolean(featuredCases?.length)
  const showServices = Boolean(services?.ai.length)
  // Which dropdown is open, if any: opening one closes the others
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const menu = (id: string) => ({
    id,
    open: openMenu === id,
    setOpen: (open: boolean) => setOpenMenu((current) => (open ? id : current === id ? null : current)),
  })
  const companyActive = COMPANY_PAGES.some((page) => isActive(pathname, page.href))

  // Keep track of how the visitor is acting (see lastInput above)
  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      lastInput = e.pointerType === 'mouse' ? 'mouse' : 'touch'
    }
    const onKey = () => {
      lastInput = 'key'
    }
    document.addEventListener('pointerdown', onPointer, true)
    document.addEventListener('pointermove', onPointer, { capture: true, passive: true })
    document.addEventListener('keydown', onKey, true)
    return () => {
      document.removeEventListener('pointerdown', onPointer, true)
      document.removeEventListener('pointermove', onPointer, true)
      document.removeEventListener('keydown', onKey, true)
    }
  }, [])

  // A tap or click anywhere outside an open dropdown closes it (on touch screens nothing else would)
  useEffect(() => {
    if (!openMenu) return
    const onPointerDown = (e: PointerEvent) => {
      if (!(e.target as Element | null)?.closest?.('[data-menu-root]')) setOpenMenu(null)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [openMenu])
  const reducedMotion = useReducedMotion()
  const isDesktop = useMediaQuery('(min-width: 64rem)')
  const toggleRef = useRef<HTMLButtonElement>(null)
  const [menuState, setMobileOpen] = useState(false)
  // The menu only exists below the lg breakpoint (64rem, the same test the stylesheet uses):
  // rotating a tablet to landscape closes it (and it stays closed)
  if (isDesktop && menuState) setMobileOpen(false)
  const mobileOpen = menuState && !isDesktop
  const [scrolled, setScrolled] = useState(false)

  // Close the mobile menu and any open dropdown whenever the route changes
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setMobileOpen(false)
    setOpenMenu(null)
  }

  // Solid backdrop once the page has scrolled
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // While the mobile menu is open: lock page scroll and close on Escape
  useEffect(() => {
    if (!mobileOpen) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setMobileOpen(false)
      // Focus would otherwise drop to <body> when the menu hides
      toggleRef.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      root.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen])

  const solid = scrolled || mobileOpen

  return (
    <header
      className={`site-header fixed top-0 left-0 right-0 z-[100] px-[3vw] transition-[padding] duration-300 ${
        solid ? 'py-3' : 'py-5'
      }`}
    >
      {/* The blur sits on its own layer: a backdrop-filter on the header itself would make it the
          containing block for the fixed mobile menu below and collapse that menu to the header's height */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 bg-bg-dark/85 backdrop-blur-xl border-b border-white/6 transition-opacity duration-300 ${
          solid ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <nav aria-label="Main" className="flex items-center justify-between gap-6">
        <Link
          href="/"
          aria-label="GenosAI home"
          onClick={() => setMobileOpen(false)}
          className="font-display text-[1.4rem] text-white tracking-[-0.02em] min-h-11 inline-flex items-center gap-2.5"
        >
          {/* No room beside the full menu until xl */}
          <BrandMark className="h-9 w-auto shrink-0 lg:hidden xl:block" />
          GenosAI
        </Link>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-10 text-[0.85rem] font-medium tracking-[0.04em]">
          {NAV_ITEMS.map((item) => {
            const active = item.href === COMPANY_HREF ? companyActive : isActive(pathname, item.href)
            const common = { item, active, animate: !reducedMotion }
            if (item.href === SERVICES_HREF && showServices) {
              return (
                <Dropdown key={item.href} {...common} {...menu('services-menu')} panelClassName="left-0 w-[min(720px,92vw)] -translate-x-10">
                  <ServicesPanel services={services!} />
                </Dropdown>
              )
            }
            if (item.href === CASES_HREF && showCases) {
              const total = caseCount ?? featuredCases!.length
              return (
                <Dropdown
                  key={item.href}
                  {...common}
                  {...menu('case-studies-menu')}
                  variant="pill"
                  count={total}
                  panelClassName="left-0 w-[min(640px,92vw)] -translate-x-[30%] xl:left-1/2 xl:w-[760px] xl:-translate-x-1/2"
                >
                  <CasesPanel cases={featuredCases!} total={total} />
                </Dropdown>
              )
            }
            if (item.href === COMPANY_HREF) {
              return (
                <Dropdown key={item.href} {...common} {...menu('company-menu')} panelClassName="right-0 w-[320px] translate-x-10">
                  <CompanyPanel pathname={pathname} />
                </Dropdown>
              )
            }
            return <NavbarItem key={item.href} {...common} />
          })}
          <CtaButton />
        </div>

        {/* Mobile toggle: 44 px target */}
        <button
          ref={toggleRef}
          type="button"
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-full text-white hover:bg-white/10 transition-colors"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          <MenuIcon isOpen={mobileOpen} />
        </button>
      </nav>

      {/* Mobile menu: full height below the header */}
      <div
        id="mobile-menu"
        hidden={!mobileOpen}
        data-lenis-prevent
        className="lg:hidden fixed inset-x-0 top-[68px] bottom-0 bg-bg-dark/97 backdrop-blur-lg border-t border-white/10 px-[6vw] py-8 overflow-y-auto overscroll-contain"
      >
        <ul className="flex flex-col gap-1 text-[1.05rem] text-white">
          {[...NAV_ITEMS.filter((item) => item.href !== COMPANY_HREF), ...COMPANY_PAGES.map((page) => ({ title: page.title.toUpperCase(), href: page.href }))].map(
            (item) => {
              const active = isActive(pathname, item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-12 items-center border-b border-white/[0.06] tracking-[0.04em] ${
                      active ? 'text-white' : 'text-white/80'
                    }`}
                  >
                    {item.title}
                    {showCases && item.href === CASES_HREF && (
                      <span className="ml-3 rounded-full bg-white/10 px-2 py-0.5 font-mono text-[0.72rem] tracking-normal text-white/75">
                        {String(caseCount ?? featuredCases!.length).padStart(2, '0')}
                      </span>
                    )}
                  </Link>
                  {showServices && item.href === SERVICES_HREF && (
                    <ul className="grid grid-cols-1 border-b border-white/[0.06] py-2 sm:grid-cols-2">
                      {[...services!.ai, ...services!.web].map((service) => (
                        <li key={service.slug}>
                          <Link
                            href={`${SERVICES_HREF}/${service.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className="flex min-h-11 items-center pl-4 text-[0.95rem] text-white/85"
                          >
                            {service.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  {showCases && item.href === CASES_HREF && (
                    <ul className="border-b border-white/[0.06] py-2">
                      {featuredCases!.map((c) => (
                        <li key={c.slug}>
                          <Link
                            href={`${CASES_HREF}/${c.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className="flex min-h-12 flex-col justify-center py-2 pl-4 text-white/85"
                          >
                            <span className="font-mono text-[0.66rem] uppercase tracking-[0.1em] text-violet-200/85">{c.industry}</span>
                            <span className="mt-1 text-[0.95rem] leading-snug">{c.title}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            },
          )}
        </ul>
        <div className="mt-8">
          <CtaButton onNavigate={() => setMobileOpen(false)} />
        </div>
      </div>
    </header>
  )
}
