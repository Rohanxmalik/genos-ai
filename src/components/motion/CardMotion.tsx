'use client'

import { useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import '@/app/motion.css'

/**
 * A card's slot in a grid, with two small motions (after the "scroll trigger" and "tilt card"
 * patterns on 21st.dev). Cards on screen at arrival come in one after another through the
 * stylesheet alone. Cards further down are held back here, once we know they are off screen, and
 * released as they scroll into view. Under a mouse the card leans a few degrees toward the pointer.
 * Without scripting, or with reduced motion, it is simply a list item.
 */
export function CardMotion({
  className = '',
  index = 0,
  column = 0,
  children,
}: {
  className?: string
  /** Position in the list: sets the order of arrival */
  index?: number
  /** Position in its row on a wide screen: neighbours in a row arrive left to right */
  column?: number
  children: ReactNode
}) {
  const ref = useRef<HTMLLIElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // already (or nearly) on screen: the stylesheet's own entrance is playing, leave it alone
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return
    el.classList.add('mo-wait')
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        el.classList.add('mo-in')
        io.disconnect()
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const lean = (e: PointerEvent<HTMLLIElement>) => {
    if (e.pointerType !== 'mouse') return
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.classList.add('is-over')
    el.style.setProperty('--mo-rx', `${(-y * 5).toFixed(2)}deg`)
    el.style.setProperty('--mo-ry', `${(x * 6).toFixed(2)}deg`)
  }

  const settle = (e: PointerEvent<HTMLLIElement>) => {
    const el = e.currentTarget
    el.classList.remove('is-over')
    el.style.removeProperty('--mo-rx')
    el.style.removeProperty('--mo-ry')
  }

  return (
    <li
      ref={ref}
      className={`mo-card mo-tilt ${className}`.trim()}
      style={{ '--mo-i': index, '--mo-col': column } as CSSProperties}
      onPointerMove={lean}
      onPointerLeave={settle}
    >
      {children}
    </li>
  )
}
