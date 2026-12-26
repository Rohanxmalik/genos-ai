'use client'

import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Leaves out a piece of the shared site chrome where it does not belong: the first design study
 * (/concept) brings all of its own, and `onlyOn` keeps a piece of the previous look (the cursor
 * light) on the one archived page that still uses it.
 */
export function ChromeGate({ onlyOn, children }: { onlyOn?: string; children: ReactNode }) {
  const pathname = usePathname()
  if (pathname?.startsWith('/concept')) return null
  if (onlyOn && pathname !== onlyOn) return null
  return <>{children}</>
}
