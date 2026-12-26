'use client'

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react'

/** Fades its content up the first time it scrolls into view. */
export function Rise({
  as: Tag = 'div',
  className = '',
  index = 0,
  style,
  children,
}: {
  as?: ElementType
  className?: string
  index?: number
  style?: CSSProperties
  children: ReactNode
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        el.classList.add('is-in')
        io.disconnect()
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={`c3-rise ${className}`} style={{ '--i': index, ...style } as CSSProperties}>
      {children}
    </Tag>
  )
}
