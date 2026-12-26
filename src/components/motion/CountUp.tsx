'use client'

import { useEffect, useRef } from 'react'

// A figure that is one number with something before or after it: "119,064", "99.7%", "150+",
// "191 KB", "0.2s". Figures made of two numbers ("16/16", "0–100", "24/7") do not match and are
// left exactly as written.
const ONE_NUMBER = /^(\D*?)(\d[\d,]*(?:\.\d+)?)(\D*)$/

/**
 * Counts a figure up from zero the first time it is seen (after the count-up components on
 * 21st.dev). The real figure is in the HTML from the start, for search engines, visitors without
 * scripting and visitors who prefer less motion; the count only stands in for it while it runs and
 * always ends on the figure exactly as it was written.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    const match = value.match(ONE_NUMBER)
    if (!el || !match || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const [, before, digits, after] = match
    const target = Number(digits.replace(/,/g, ''))
    if (!Number.isFinite(target) || target === 0) return
    const decimals = (digits.split('.')[1] ?? '').length
    const grouped = digits.includes(',')
    const format = (n: number) => {
      const [whole, fraction] = n.toFixed(decimals).split('.')
      const head = grouped ? whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : whole
      return fraction ? `${head}.${fraction}` : head
    }

    let frame = 0
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        io.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 1500)
          const eased = 1 - Math.pow(1 - t, 4)
          el.textContent = t < 1 ? `${before}${format(target * eased)}${after}` : value
          if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
      el.textContent = value
    }
  }, [value])

  return <span ref={ref}>{value}</span>
}
