import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getCaseStudyBySlug, getCaseStudySlugs } from '@/lib/case-studies/case-studies'
import { CaseStats } from '@/components/case-studies/CaseStats'
import { CaseStudyBody } from '@/components/case-studies/CaseStudyBody'
import { CaseStudyCover } from '@/components/case-studies/CaseStudyCover'
import { TagPill } from '@/components/blog/TagPill'
import { ReadingProgress } from '@/components/motion/ReadingProgress'
import { SectionRail } from '@/components/motion/SectionRail'

import { SITE_URL as BASE_URL } from '@/lib/site-facts'
import { CtaBand, Page, PageHead } from '@/components/site/Page'

export async function generateStaticParams() {
  return getCaseStudySlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const study = getCaseStudyBySlug(slug)
  if (!study) return { title: 'Case study not found' }

  const ogImage = `${BASE_URL}/case-studies/${slug}-og.png`

  return {
    // The root layout's title template appends "| GenosAI"
    title: `${study.seoTitle}: Case Study`,
    description: study.description,
    alternates: { canonical: `${BASE_URL}/case-studies/${slug}` },
    openGraph: {
      title: study.seoTitle,
      description: study.description,
      url: `${BASE_URL}/case-studies/${slug}`,
      type: 'article',
      images: [{ url: ogImage, width: 1200, height: 630, alt: study.seoTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: study.seoTitle,
      description: study.description,
      images: [ogImage],
    },
  }
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const study = getCaseStudyBySlug(slug)
  if (!study) notFound()

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: study.seoTitle,
    description: study.description,
    image: `${BASE_URL}/case-studies/${slug}.webp`,
    about: study.category,
    author: {
      '@type': 'Organization',
      name: 'GenosAI',
      url: BASE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'GenosAI',
      url: BASE_URL,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${BASE_URL}/case-studies/${slug}`,
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Page width="text">
        <ReadingProgress />
        <PageHead
          crumbs={[{ label: 'Case studies', href: '/case-studies' }, { label: study.industry }]}
          title={study.title}
          lede={study.description}
        >
          <p className="c3-meta c3-mono" style={{ marginTop: 24 }}>
            <span>{study.category}</span>
            <span>{study.year}</span>
            <span>{study.readTime} read</span>
          </p>
          <div className="c3-tags">
            {study.tags.map((tag) => (
              <TagPill key={tag} tag={tag} />
            ))}
          </div>
        </PageHead>

        <div className="c3-article-cover mo-cover">
          <CaseStudyCover slug={study.slug} alt={study.seoTitle} priority />
        </div>

        <CaseStats items={study.stats} />
        <p className="c3-case-note">{study.note}</p>

        <div className="c3-article-body">
          <CaseStudyBody content={study.content} />
        </div>
        <SectionRail />

        <CtaBand
          title={
            <>
              Have a problem like this? <em>We reply within 24 hours.</em>
            </>
          }
          secondary={{ label: 'More case studies', href: '/case-studies' }}
        />
      </Page>
    </>
  )
}
