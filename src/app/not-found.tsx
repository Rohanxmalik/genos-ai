import type { Metadata } from 'next'
import Link from 'next/link'
import { Arrow } from '@/components/site/Page'

// Next.js adds its own "noindex" tag; this keeps the site-wide robots tag from saying "index" here
export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
}

const LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Case studies', href: '/case-studies' },
  { label: 'Process', href: '/process' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export default function NotFound() {
  return (
    <main className="c3-page">
      <div className="c3-wrap c3-lost">
        <p className="c3-kicker c3-mono">
          <span>404</span> Page not found
        </p>
        <h1 className="c3-h1p">
          404. <em>Nothing here.</em>
        </h1>
        <p className="c3-lede">The link may be old or mistyped. Try one of these, or book a call and tell us what you need.</p>
        <ul className="c3-chips c3-mono">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
        <div className="c3-actions">
          <Link href="/strategy-call" className="c3-btn c3-mono">
            Book a discovery call <Arrow />
          </Link>
        </div>
      </div>
    </main>
  )
}
