'use client'

import Link from 'next/link'
import { useId, useRef, useState } from 'react'

export type FaqEntry = { question: string; answer: string; category: string }
export type FaqCategory = { key: string; label: string }

/**
 * Every question on one page, grouped by topic, with a topic filter and a search box. The full
 * list is in the HTML the server sends; filtering only hides what does not match. One answer is
 * open at a time. (The layout follows the FAQ blocks with category filters on 21st.dev.)
 */
export function FaqExplorer({ items: given, categories }: { items: FaqEntry[]; categories: FaqCategory[] }) {
  const uid = useId()
  // a question filed under a topic this page does not list goes to the last topic, never off the page
  const lastTopic = categories[categories.length - 1]?.key ?? ''
  const items = given.map((item) => (categories.some((group) => group.key === item.category) ? item : { ...item, category: lastTopic }))
  const searchRef = useRef<HTMLInputElement>(null)
  const searchId = useId()
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  // the order on the page: topic by topic, each topic in the order its questions were given
  const ordered = categories.flatMap((group) => items.filter((item) => item.category === group.key))
  const [open, setOpen] = useState<string | null>(ordered[0]?.question ?? null)

  const terms = query.toLowerCase().split(/\s+/).filter(Boolean)
  const matches = (item: FaqEntry) => {
    if (category !== 'all' && item.category !== category) return false
    const text = `${item.question} ${item.answer}`.toLowerCase()
    return terms.every((term) => text.includes(term))
  }
  const shown = items.filter(matches)
  // a search that leaves one question answers it straight away
  const openNow = terms.length > 0 && shown.length === 1 ? shown[0].question : open

  const filters = [{ key: 'all', label: 'All questions' }, ...categories]
  const countIn = (key: string) => (key === 'all' ? items.length : items.filter((item) => item.category === key).length)

  return (
    <div className="c3-fq">
      <div className="c3-fq-side">
        <div className="c3-fq-search">
          <label className="c3-mono" htmlFor={searchId}>
            Search the questions
          </label>
          <span className="c3-fq-field">
            <input
              ref={searchRef}
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="cost, weeks, WhatsApp"
              autoComplete="off"
              spellCheck={false}
            />
            {query && (
              <button
                type="button"
                className="c3-mono"
                aria-label="Clear the search"
                onClick={() => {
                  setQuery('')
                  searchRef.current?.focus()
                }}
              >
                Clear
              </button>
            )}
          </span>
        </div>

        <div className="c3-fq-filters" role="group" aria-label="Filter questions by topic">
          {filters.map((filter) => (
            <button
              key={filter.key}
              type="button"
              className="c3-mono"
              aria-pressed={category === filter.key}
              onClick={() => setCategory(filter.key)}
            >
              <span>{filter.label}</span>
              <b>{String(countIn(filter.key)).padStart(2, '0')}</b>
            </button>
          ))}
        </div>

        <p className="c3-mono c3-fq-count" role="status" aria-live="polite">
          Showing {shown.length} of {items.length}
        </p>
      </div>

      <div className="c3-fq-main">
        {categories.map((group) => {
          const inGroup = shown.filter((item) => item.category === group.key)
          if (inGroup.length === 0) return null
          return (
            <section key={group.key} className="c3-fq-group" aria-labelledby={`${uid}-${group.key}`}>
              <h2 className="c3-mono" id={`${uid}-${group.key}`}>
                <span>{group.label}</span>
                <b>{String(inGroup.length).padStart(2, '0')}</b>
              </h2>
              <ul className="c3-faq-list">
                {inGroup.map((item) => {
                  const n = ordered.indexOf(item)
                  const isOpen = openNow === item.question
                  return (
                    <li key={item.question} className={isOpen ? 'is-open' : undefined}>
                      <h3>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`${uid}-panel-${n}`}
                          id={`${uid}-button-${n}`}
                          onClick={() => setOpen(isOpen ? null : item.question)}
                        >
                          <span className="c3-mono">{String(n + 1).padStart(2, '0')}</span>
                          <span>{item.question}</span>
                          <i aria-hidden="true" />
                        </button>
                      </h3>
                      <div
                        id={`${uid}-panel-${n}`}
                        role="region"
                        aria-labelledby={`${uid}-button-${n}`}
                        inert={!isOpen}
                        className="c3-faq-panel"
                      >
                        <div>
                          <p>{item.answer}</p>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </section>
          )
        })}

        {shown.length === 0 && (
          <div className="c3-fq-empty">
            <p className="c3-fq-empty-title">No question matches{query ? ` “${query}”` : ''}.</p>
            <p>
              Ask us directly and we reply within 24 hours.{' '}
              <Link href="/contact">Contact us</Link>
            </p>
            <button
              type="button"
              className="c3-ghost c3-mono"
              onClick={() => {
                setQuery('')
                setCategory('all')
                // this button disappears with the empty state; keep the keyboard where the search is
                searchRef.current?.focus()
              }}
            >
              Show all questions
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
