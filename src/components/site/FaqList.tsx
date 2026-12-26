'use client'

import { useState } from 'react'

/** Questions that open one at a time. Every answer stays in the HTML when closed. */
export function FaqList({ items, name = 'faq' }: { items: { question: string; answer: string }[]; name?: string }) {
  const [open, setOpen] = useState(0)

  return (
    <ul className="c3-faq-list">
      {items.map((faq, i) => {
        const isOpen = open === i
        return (
          <li key={faq.question} className={isOpen ? 'is-open' : undefined}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${name}-panel-${i}`}
                id={`${name}-button-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span className="c3-mono">{String(i + 1).padStart(2, '0')}</span>
                <span>{faq.question}</span>
                <i aria-hidden="true" />
              </button>
            </h3>
            <div id={`${name}-panel-${i}`} role="region" aria-labelledby={`${name}-button-${i}`} inert={!isOpen} className="c3-faq-panel">
              <div>
                <p>{faq.answer}</p>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
