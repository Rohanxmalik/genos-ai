// The frame every inner page is built from: breadcrumb, title block, sections, closing call to action.

import type { ReactNode } from 'react'
import Link from 'next/link'
import { PROOF_LINE } from '@/lib/site-facts'
import '@/app/motion.css'

export function Arrow() {
  return (
    <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
      <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

export type Crumb = { label: string; href?: string }

/** The page's <main>: clears the fixed header and sets the reading width. */
export function Page({ width = 'wide', children }: { width?: 'wide' | 'text'; children: ReactNode }) {
  return (
    <main className={`c3-page${width === 'text' ? ' c3-page--text' : ''}`}>
      <div className="c3-wrap">{children}</div>
    </main>
  )
}

export function Crumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="c3-crumbs c3-mono">
        <li>
          <Link href="/">Home</Link>
        </li>
        {items.map((item) => (
          <li key={item.label} aria-current={item.href ? undefined : 'page'}>
            {item.href ? <Link href={item.href}>{item.label}</Link> : item.label}
          </li>
        ))}
      </ol>
    </nav>
  )
}

/** Title block: small label, h1, lead paragraph, then whatever the page adds (chips, buttons).
 *  Its parts arrive in turn as the page opens (mo-head, in motion.css): styling only, no script. */
export function PageHead({
  crumbs,
  kicker,
  title,
  lede,
  children,
}: {
  crumbs: Crumb[]
  kicker?: ReactNode
  title: ReactNode
  lede?: ReactNode
  children?: ReactNode
}) {
  return (
    <header className="c3-pagehead mo-head">
      <Crumbs items={crumbs} />
      {kicker && <p className="c3-kicker c3-mono">{kicker}</p>}
      <h1 className="c3-h1p">{title}</h1>
      {lede && <p className="c3-lede">{lede}</p>}
      {children}
    </header>
  )
}

/** A titled block of a page: heading on the left, content on the right on wide screens. */
export function Block({ id, title, intro, children }: { id?: string; title: ReactNode; intro?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="c3-block">
      <div className="c3-block-head">
        <h2 className="c3-h2">{title}</h2>
        {intro && <p className="c3-lede">{intro}</p>}
      </div>
      <div className="c3-block-body">{children}</div>
    </section>
  )
}

/** Figures in a row: value above, what it counts below. */
export function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="c3-statrow">
      {items.map((item) => (
        <div key={item.label}>
          <dt>{item.value}</dt>
          <dd>{item.label}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Every inner page ends here: the offer, in numbers, and the booking button. */
export function CtaBand({
  title = (
    <>
      Tell us where the hours go. <em>We reply within 24 hours.</em>
    </>
  ),
  secondary = { label: 'See how we work', href: '/process' },
}: {
  title?: ReactNode
  secondary?: { label: string; href: string }
}) {
  return (
    <aside className="c3-cta" aria-label="Book a discovery call">
      <div>
        <p className="c3-kicker c3-mono">Free discovery call · fixed quote before any work starts</p>
        <p className="c3-cta-title">{title}</p>
        <p className="c3-mono c3-cta-proof">{PROOF_LINE}</p>
      </div>
      <div className="c3-actions">
        <Link href="/strategy-call" className="c3-btn c3-mono">
          Book a discovery call <Arrow />
        </Link>
        <Link href={secondary.href} className="c3-ghost c3-mono">
          {secondary.label}
        </Link>
      </div>
    </aside>
  )
}
