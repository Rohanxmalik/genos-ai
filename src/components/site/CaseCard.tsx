import type { CSSProperties } from 'react'
import Link from 'next/link'
import { Spotlight } from '@/components/home/Spotlight'
import type { CaseStudy } from '@/lib/case-studies/case-studies'
import { CASE_COLORS } from '@/lib/landing'
import { Arrow } from './Page'

/** A case study as a card: who it was for, its headline, its numbers and where they come from. */
export function CaseCard({ study, as: Heading = 'h3' }: { study: CaseStudy; as?: 'h2' | 'h3' }) {
  return (
    <Spotlight className="c3-case" style={{ '--c': CASE_COLORS[study.slug] ?? '#ecebe6' } as CSSProperties}>
      <p className="c3-case-tag c3-mono">
        <i aria-hidden="true" />
        {study.industry} · {study.category}
      </p>
      <Heading className="c3-case-title">
        <Link href={`/case-studies/${study.slug}`}>{study.title}</Link>
      </Heading>
      <dl className="c3-case-stats">
        {study.stats.slice(0, 3).map((stat) => (
          <div key={stat.label}>
            <dt>{stat.value}</dt>
            <dd>{stat.label}</dd>
          </div>
        ))}
      </dl>
      <p className="c3-case-note">{study.note}</p>
      <span className="c3-case-more c3-mono" aria-hidden="true">
        Read the case study <Arrow />
      </span>
    </Spotlight>
  )
}
