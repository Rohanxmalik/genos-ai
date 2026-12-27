import Link from 'next/link'
import { Linkedin } from 'lucide-react'
import { BrandMark } from '@/components/BrandMark'
import { AI_SERVICES, CONTACT_EMAIL, COUNTRIES_SHORT, FACT_TEXT, LINKEDIN_URL, WEB_SERVICES, X_URL } from '@/lib/site-facts'

const NAV_LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Process', href: '/process' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Book a Discovery Call', href: '/strategy-call' },
]

const COMPANY_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Technology', href: '/technology' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

const SERVICE_LINKS = [...AI_SERVICES, ...WEB_SERVICES].map((service) => ({ label: service.name, href: `/services/${service.slug}` }))

function XLogo({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

const SOCIALS = [
  { icon: Linkedin, label: 'GenosAI on LinkedIn', href: LINKEDIN_URL },
  { icon: XLogo, label: 'GenosAI on X', href: X_URL },
]

const HEADING = 'text-[0.7rem] font-semibold tracking-[0.15em] uppercase text-white/60 mb-5'
const LINK = 'text-[0.88rem] text-white/70 hover:text-white transition-colors'

export function Footer() {
  return (
    <footer className="relative z-10 bg-bg-dark border-t border-white/6 pt-16 pb-8 px-[5vw]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_0.8fr_1.15fr_1fr] gap-x-10 gap-y-12 mb-16">
          {/* Brand */}
          <div>
            <Link href="/" className="font-display text-[1.5rem] text-white tracking-[-0.02em] inline-flex items-center gap-2.5 mb-4">
              <BrandMark className="h-10 w-auto shrink-0" />
              GenosAI
            </Link>
            <p className="text-[0.85rem] leading-[1.6] text-white/65 max-w-[34ch]">
              GenosAI engineers AI systems that take the repetitive work off your team, with your people in control. For
              businesses of every kind across the {COUNTRIES_SHORT}.
            </p>
            <p className="mt-5 inline-flex items-center gap-2.5 text-[0.75rem] text-white/65">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#c8f250]" />
              Free discovery call · reply within 24 hours
            </p>
          </div>

          {/* Navigation */}
          <nav aria-labelledby="footer-nav-heading">
            <h2 id="footer-nav-heading" className={HEADING}>
              Navigation
            </h2>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={LINK}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-labelledby="footer-company-heading">
            <h2 id="footer-company-heading" className={HEADING}>
              Company
            </h2>
            <ul className="flex flex-col gap-3">
              {COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={LINK}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-labelledby="footer-services-heading">
            <h2 id="footer-services-heading" className={HEADING}>
              Services
            </h2>
            <ul className="flex flex-col gap-3">
              {SERVICE_LINKS.map((service) => (
                <li key={service.label}>
                  <Link href={service.href} className={LINK}>
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className={HEADING}>Contact</h2>
            <ul className="flex flex-col gap-3">
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className={LINK}>
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
            <div className="flex gap-2 mt-6 -ml-2">
              {SOCIALS.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white/65 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* The name, set as wide as the page */}
        <div className="footer-wordmark-box">
          <p aria-hidden="true" className="footer-wordmark font-display select-none">
            GenosAI
          </p>
        </div>
        <p className="mb-6 text-center font-mono text-[0.68rem] uppercase tracking-[0.1em] text-white/60">
          {FACT_TEXT.projects} projects · {FACT_TEXT.clients} clients · {FACT_TEXT.countries} countries
        </p>

        {/* Bottom bar (the WhatsApp button moves up while this row is on screen) */}
        <div
          id="site-footer-bottom"
          className="border-t border-white/6 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-[0.75rem] text-white/60">&copy; {new Date().getFullYear()} GenosAI. All rights reserved.</p>
          <div className="flex gap-6 text-[0.75rem]">
            <Link href="/privacy" className="text-white/65 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-white/65 hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
