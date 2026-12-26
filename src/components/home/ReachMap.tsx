'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ROUTES } from '@/lib/landing'

/** The same dotted map without its animated routes: shown if the animated one cannot be downloaded. */
function StillMap() {
  return (
    <Image
      src="/images/world-map.svg"
      alt="Dotted world map of the markets GenosAI serves: India, the UAE, the UK, the USA and Australia"
      width={1056}
      height={533}
      unoptimized
      className="c3-map-still"
    />
  )
}

const WorldMap = dynamic(
  () =>
    import('@/components/ui/map').then(
      (m) => m.WorldMap,
      () => StillMap,
    ),
  { ssr: false },
)

/** The world map of the markets we serve. Its code is fetched when the section comes near, not before. */
export function ReachMap() {
  const ref = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        setNear(true)
        io.disconnect()
      },
      { rootMargin: '600px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className="c3-map">
      {near && <WorldMap lineColor="#c8f250" dots={ROUTES} />}
    </div>
  )
}
