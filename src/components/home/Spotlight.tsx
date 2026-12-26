'use client'

import type { CSSProperties, ReactNode } from 'react'

/**
 * A card whose border and surface light up under the pointer. The handler only writes two
 * CSS variables; the stylesheet draws the light. (The pattern is the "spotlight card" common
 * on 21st.dev; this is our own small version of it.)
 */
export function Spotlight({ className = '', style, children }: { className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div
      className={`c3-spot ${className}`}
      style={style}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
      }}
    >
      {children}
    </div>
  )
}
