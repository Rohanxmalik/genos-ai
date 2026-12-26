'use client'

import { usePathname } from 'next/navigation'
import { EtheralShadowBg } from '@/components/ui/etheral-shadow-bg'

/* The site's pages draw their own backgrounds. Only the archived previous home page
   still asks for the old animated one. */
export function SiteBackground() {
  const pathname = usePathname()
  return pathname === '/classic' ? <EtheralShadowBg /> : null
}
