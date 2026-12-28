import type { Metadata } from 'next'
import { getAllCaseStudies } from '@/lib/case-studies/case-studies'
import { OG_IMAGE, SITE_URL } from '@/lib/site-facts'
import { CardMotion } from '@/components/motion/CardMotion'
import { CaseCard } from '@/components/site/CaseCard'
import { CtaBand, Page, PageHead } from '@/components/site/Page'

export const metadata: Metadata = {
  title: 'Client Case Studies',
  description:
    'How GenosAI builds AI systems for real businesses: WhatsApp operations agents, AI sales engines, deal sourcing, due diligence and edge computer vision.',
  alternates: { canonical: `${SITE_URL}/case-studies` },
  openGraph: {
    title: 'Client Case Studies | GenosAI',
    description:
      'How GenosAI builds AI systems for real businesses, from WhatsApp operations agents to edge computer vision.',
    url: `${SITE_URL}/case-studies`,
    type: 'website',
    images: [OG_IMAGE],
  },
}

const collectionSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'GenosAI Client Case Studies',
  description:
    'How GenosAI builds AI systems for real businesses: operations agents, sales engines, deal sourcing, due diligence and edge computer vision.',
  url: `${SITE_URL}/case-studies`,
  publisher: {
    '@type': 'Organization',
    name: 'GenosAI',
    url: SITE_URL,
  },
}

export default function CaseStudiesPage() {
  const caseStudies = getAllCaseStudies()
  // three cards to a row; when that would leave two over, the first row holds two (see .c3-case-item)
  const lead = caseStudies.length % 3 === 2 ? 2 : 0

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <Page>
        <PageHead
          crumbs={[{ label: 'Case studies' }]}
          kicker={
            <>
              <span>{String(caseStudies.length).padStart(2, '0')}</span> Published case studies
            </>
          }
          title={
            <>
              Six systems. <em>Every number is on the page.</em>
            </>
          }
          lede="What we built, how it works and what it measured, for clients in construction, real estate, investment, warehouse operations and academia. Each study says where its numbers come from. Most client names are withheld."
        />

        {caseStudies.length === 0 ? (
          <p className="c3-lede">No case studies published yet.</p>
        ) : (
          <ul className="c3-cases" aria-label="All case studies">
            {caseStudies.map((study, i) => (
              <CardMotion key={study.slug} className="c3-case-item" index={i} column={i < lead ? i : (i - lead) % 3}>
                <CaseCard study={study} as="h2" />
              </CardMotion>
            ))}
          </ul>
        )}

        <CtaBand secondary={{ label: 'See the services', href: '/services' }} />
      </Page>
    </>
  )
}
