'use client'

import { useEffect, useRef, useState } from 'react'
import { FACTS, FACT_TEXT } from '@/lib/site-facts'
import { useReducedMotion } from '@/hooks/useMotionPrefs'

type Stat = {
  label: string
  /** Final text, rendered in the HTML so it is right without JavaScript */
  text: string
  /** Numbers that count up once when the strip scrolls into view */
  countTo?: number
  suffix?: string
}

const STATS: Stat[] = [
  { label: 'Projects shipped', text: FACT_TEXT.projects, countTo: FACTS.projects, suffix: '+' },
  { label: 'Clients', text: FACT_TEXT.clients, countTo: FACTS.clients },
  { label: 'Countries', text: FACT_TEXT.countries, countTo: FACTS.countries },
  { label: 'Typical delivery', text: FACT_TEXT.deliveryShort },
]

function StatValue({ stat, play }: { stat: Stat; play: boolean }) {
  const [value, setValue] = useState<number | null>(null)

  useEffect(() => {
    if (!play || stat.countTo === undefined) return
    const end = stat.countTo
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const progress = Math.min((now - start) / 1600, 1)
      setValue(Math.round((1 - Math.pow(1 - progress, 3)) * end))
      if (progress < 1) raf = requestAnimationFrame(tick)
      else setValue(null)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [play, stat.countTo])

  return <>{value === null ? stat.text : `${value}${stat.suffix ?? ''}`}</>
}

/* Proof strip under the hero: the facts, rendered as final values */
export function StatsBar() {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()
  const [play, setPlay] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el || reducedMotion) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlay(true)
          observer.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [reducedMotion])

  return (
    <section
      ref={sectionRef}
      aria-label="GenosAI in numbers"
      className="relative py-12 md:py-16 px-[5vw] border-y border-white/[0.05] bg-gradient-to-b from-white/[0.02] to-transparent"
    >
      <dl className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
        {STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center text-center">
            <dt className="order-2 mt-2 text-[0.72rem] font-semibold tracking-[0.15em] uppercase text-violet-300/80">
              {stat.label}
            </dt>
            <dd className="order-1 font-display text-[clamp(2.5rem,4vw,3.5rem)] font-normal text-text-on-dark leading-none tabular-nums">
              <StatValue stat={stat} play={play} />
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-8 text-center text-[0.8rem] text-white/60">Founder-led delivery across the USA, UK, UAE, India and Australia.</p>
    </section>
  )
}
