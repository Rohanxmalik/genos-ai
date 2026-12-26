'use client'

import { useEffect, useRef, type CSSProperties } from 'react'

/**
 * One sentence, set large, whose words fill from faint to full as it scrolls through the screen
 * (after the "Scroll Fill Headline" pattern on 21st.dev). The script only writes one number, the
 * progress, onto the section; the stylesheet works out each word's strength from it. Without
 * scripting, or when the visitor prefers less motion, every word is simply full strength.
 */
export function Statement({ text, emphasisFrom }: { text: string; emphasisFrom?: number }) {
  const ref = useRef<HTMLElement>(null)
  const words = text.split(' ')

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.classList.add('is-live')
    let frame = 0
    let visible = false
    const update = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when the sentence enters at the bottom, 1 once it has risen to the upper third
      const p = Math.min(1, Math.max(0, (vh * 0.92 - r.top) / (vh * 0.62 + r.height * 0.5)))
      el.style.setProperty('--p', p.toFixed(3))
    }
    const onScroll = () => {
      if (visible && !frame) frame = requestAnimationFrame(update)
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) onScroll()
    })
    io.observe(el)
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section ref={ref} className="c3-statement" aria-label="What we stand for">
      <p style={{ '--n': words.length } as CSSProperties}>
        {words.map((word, i) => (
          <span key={i} className={emphasisFrom !== undefined && i >= emphasisFrom ? 'is-soft' : undefined} style={{ '--w': i } as CSSProperties}>
            {word}{' '}
          </span>
        ))}
      </p>
    </section>
  )
}
