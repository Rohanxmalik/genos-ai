import type { ReactNode } from 'react'
import { Page, PageHead } from '@/components/site/Page'

/* Shared layout for the privacy policy and terms pages */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <Page width="text">
      <PageHead crumbs={[{ label: title }]} kicker={`Last updated ${updated}`} title={title} />
      <div className="c3-prose" style={{ marginTop: 'clamp(36px, 5vw, 64px)' }}>
        {children}
      </div>
    </Page>
  )
}
