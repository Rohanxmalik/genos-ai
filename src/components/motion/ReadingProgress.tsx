'use client'

import { useEffect, useRef } from 'react'
import '@/app/motion.css'

/**
 * A hairline along the top edge of the screen that fills as the article is read (after the
 * scroll-progress pattern on 21st.dev). It measures the article's body, not the whole page, so it
 * is full when the text ends, before the closing call to action and the footer. The script only
 * writes one number; the stylesheet draws the line. Decorative: hidden from assistive technology,
 * absent without scripting and with reduced motion.
 */
export function ReadingProgress({ target = '.c3-article-body' }: { target?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bar = ref.current
    const body = document.querySelector<HTMLElement>(target)
    if (!bar || !body || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      const r = body.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when the text reaches the upper part of the screen, 1 when its last line comes into view
      const total = r.height - vh * 0.6
      const p = total > 0 ? Math.min(1, Math.max(0, (vh * 0.4 - r.top) / total)) : 0
      bar.style.setProperty('--mo-p', p.toFixed(4))
      bar.classList.toggle('is-on', p > 0 && r.bottom > 0)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [target])

  return (
    <div ref={ref} className="mo-progress" aria-hidden="true">
      <i />
    </div>
  )
}
