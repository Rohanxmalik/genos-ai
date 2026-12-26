'use client'

// Counts up to a number the first time it is seen.
// Adapted from Magic UI's NumberTicker (MIT licence, magicui.design), which is also listed on 21st.dev.

import { useEffect, useRef } from 'react'
import { useInView, useMotionValue, useSpring } from 'framer-motion'

export function NumberTicker({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const motionValue = useMotionValue(0)
  const spring = useSpring(motionValue, { damping: 60, stiffness: 100 })
  const inView = useInView(ref, { once: true })

  // Visitors who ask for less motion keep the number that is already in the HTML: nothing counts.
  useEffect(() => {
    if (inView && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) motionValue.set(value)
  }, [inView, motionValue, value])

  useEffect(
    () =>
      spring.on('change', (latest) => {
        if (ref.current) ref.current.textContent = `${Math.round(latest)}${suffix}`
      }),
    [spring, suffix],
  )

  // The real number is in the HTML from the start (search engines, no JavaScript, reduced motion);
  // the count-up only replaces it once it starts.
  return (
    <span ref={ref} className="c3-ticker">
      {value}
      {suffix}
    </span>
  )
}
