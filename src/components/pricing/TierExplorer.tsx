'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Arrow } from '@/components/site/Page'

export type TierService = {
  slug: string
  name: string
  /** Short name for the switcher */
  navLabel: string
  kicker: string
  timeline: string
  tiers: { name: string; detail: string }[]
}

export type TierGroup = { label: string; services: TierService[] }

/**
 * Pick a system and see how its scope grows, from the smallest build to the largest. No prices:
 * those are quoted on the discovery call. One tab list across both groups:
 * arrow keys, Home and End move between systems. Every panel is in the HTML; the ones not
 * chosen are hidden.
 */
export function TierExplorer({ groups, initial }: { groups: TierGroup[]; initial: string }) {
  const all = groups.flatMap((group) => group.services)
  const [selected, setSelected] = useState(all.some((s) => s.slug === initial) ? initial : all[0].slug)
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({})

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, slug: string) => {
    const i = all.findIndex((s) => s.slug === slug)
    let next = -1
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (i + 1) % all.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (i - 1 + all.length) % all.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = all.length - 1
    if (next < 0) return
    event.preventDefault()
    const target = all[next].slug
    setSelected(target)
    tabs.current[target]?.focus({ preventScroll: true })
  }

  // On phones each row of tabs scrolls sideways. Keep the chosen tab inside its row, moving only
  // the row (never the page), including on first load when the default sits further along.
  useEffect(() => {
    const tab = tabs.current[selected]
    const row = tab?.parentElement
    if (!tab || !row) return
    const edge = 20
    const t = tab.getBoundingClientRect()
    const r = row.getBoundingClientRect()
    if (t.right > r.right - edge) row.scrollLeft += t.right - r.right + edge
    else if (t.left < r.left + edge) row.scrollLeft -= r.left + edge - t.left
  }, [selected])

  return (
    <div className="c3-pc-explorer">
      <div role="tablist" aria-label="Choose a system" className="c3-pc-tabs">
        {groups.map((group) => (
          <div key={group.label} role="presentation" className="c3-pc-tabgroup">
            <span className="c3-mono c3-pc-tabgroup-label" aria-hidden="true">
              {group.label}
            </span>
            <div role="presentation" className="c3-pc-tabscroll">
              {group.services.map((service) => {
                const isSelected = service.slug === selected
                return (
                  <button
                    key={service.slug}
                    ref={(el) => {
                      tabs.current[service.slug] = el
                    }}
                    type="button"
                    role="tab"
                    id={`pc-tab-${service.slug}`}
                    aria-selected={isSelected}
                    aria-controls={`pc-panel-${service.slug}`}
                    tabIndex={isSelected ? 0 : -1}
                    className="c3-pc-tab"
                    onClick={() => setSelected(service.slug)}
                    onKeyDown={(event) => onKeyDown(event, service.slug)}
                  >
                    {service.navLabel}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      {all.map((service) => (
        <div
          key={service.slug}
          role="tabpanel"
          id={`pc-panel-${service.slug}`}
          aria-labelledby={`pc-tab-${service.slug}`}
          hidden={service.slug !== selected}
          tabIndex={0}
          className="c3-pc-panel"
        >
          <div className="c3-pc-panel-head">
            <div>
              <p className="c3-mono c3-pc-panel-kicker">{service.kicker}</p>
              <h3>{service.name}</h3>
            </div>
            <dl className="c3-pc-meta">
              <div>
                <dt>{service.timeline}</dt>
                <dd className="c3-mono">To live</dd>
              </div>
              <div>
                <dt>1</dt>
                <dd className="c3-mono">Fixed quote first</dd>
              </div>
            </dl>
          </div>

          <ol className="c3-pc-tiers">
            {service.tiers.map((tier, i) => (
              <li key={tier.name} className={`c3-pc-tier${i === 1 ? ' is-mid' : ''}`}>
                <p className="c3-mono c3-pc-tier-num">Scope 0{i + 1}</p>
                <h4>{tier.name}</h4>
                <p className="c3-pc-tier-detail">{tier.detail}</p>
              </li>
            ))}
          </ol>

          <div className="c3-pc-panel-foot">
            <p>A ballpark figure on the free discovery call, and a fixed quote before any work starts.</p>
            <div className="c3-pc-panel-actions">
              <Link href={`/services/${service.slug}`} className="c3-ghost c3-mono">
                See {service.name} <Arrow />
              </Link>
              <Link href="/strategy-call" className="c3-btn c3-mono">
                Book a discovery call <Arrow />
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
