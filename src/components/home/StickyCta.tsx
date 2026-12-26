'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

/**
 * On phones the header's button is inside the menu, so once the opening sequence has scrolled
 * past, a booking button stays within thumb's reach. It steps aside while the booking form or
 * the footer is on screen.
 */
export function StickyCta() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const stage = document.querySelector('.c3-stage')
    const book = document.getElementById('book')
    if (!stage || !book) return
    let pastStage = false
    let atBook = false
    const update = () => setShow(pastStage && !atBook)
    const stageObserver = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1]
      pastStage = !entry.isIntersecting && entry.boundingClientRect.bottom < 0
      update()
    })
    const bookObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1]
        // at the form, or anywhere below it (the footer)
        atBook = entry.isIntersecting || entry.boundingClientRect.top < 0
        update()
      },
      { rootMargin: '0px 0px -20% 0px' },
    )
    stageObserver.observe(stage)
    bookObserver.observe(book)
    return () => {
      stageObserver.disconnect()
      bookObserver.disconnect()
    }
  }, [])

  return (
    <div className={`c3-sticky${show ? ' is-on' : ''}`} inert={!show}>
      <Link href="/strategy-call" className="c3-btn c3-mono">
        Book a discovery call
      </Link>
    </div>
  )
}
