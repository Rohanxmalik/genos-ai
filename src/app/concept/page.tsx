import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Mono } from 'next/font/google'
import { ConceptChapter } from '@/components/concept/ConceptChapter'
import { ConceptHero } from '@/components/concept/ConceptHero'
import './concept.css'

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cx-serif',
  display: 'swap',
})

const mono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-cx-mono',
  display: 'swap',
})

// A design study, not a public page: keep it out of search results.
export const metadata: Metadata = {
  title: 'Design concept: the hand-off',
  description: 'A design study for the GenosAI home page.',
  robots: { index: false, follow: false },
}

export default function ConceptPage() {
  return (
    <main className={`cx-root ${serif.variable} ${mono.variable}`}>
      <style>{'html,body{background:#0b0a08}'}</style>
      <noscript>
        <style>{'.cx-arm,.cx-reveal{opacity:1!important;transform:none!important}'}</style>
      </noscript>
      <ConceptHero />
      <ConceptChapter />
    </main>
  )
}
