import Link from 'next/link'
import type { CaseStudy } from '@/lib/case-studies/case-studies'
import { CaseStudyCover } from './CaseStudyCover'

type Props = { study: CaseStudy; sizes?: string; headingLevel?: 'h2' | 'h3' }

/* Card used by the archived previous home page (/classic). The site itself uses components/site/CaseCard. */
export function CaseStudyCard({ study, sizes, headingLevel: Heading = 'h3' }: Props) {
  return (
    <Link href={`/case-studies/${study.slug}`} className="group block h-full rounded-2xl">
      <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-bg-dark/60 transition-colors hover:border-white/25">
        <CaseStudyCover slug={study.slug} alt={study.seoTitle} sizes={sizes} rounded={false} />
        <div className="flex flex-1 flex-col p-6">
          <p className="mb-3 text-xs uppercase tracking-wide text-white/65">
            {study.industry} · {study.category}
          </p>
          <Heading className="font-display text-xl leading-snug text-white">{study.title}</Heading>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-white/65">{study.description}</p>
          <dl className="mt-auto grid grid-cols-2 gap-4 pt-5">
            {study.stats.slice(0, 2).map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-2xl text-white">{stat.value}</dt>
                <dd className="mt-1 text-xs leading-snug text-white/60">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </article>
    </Link>
  )
}
