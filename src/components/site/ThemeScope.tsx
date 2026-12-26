'use client'

import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Puts the page content in the site's design scope (.c3-root: type, colour, spacing tokens).
 * The two archived looks keep their own: the previous home page and the first design study.
 */
export function ThemeScope({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const archived = pathname === '/classic' || pathname?.startsWith('/concept')
  return <div className={archived ? undefined : 'c3-root'}>{children}</div>
}
