import type { Metadata } from 'next'
import { CoreHero } from '@/components/core/CoreHero'
import { BookCall } from '@/components/home/BookCall'
import { AboutBand, Engagement, Explore, Industries, Principles, SelectedWork, ServicesBento, Stack } from '@/components/home/Sections'
import { Statement } from '@/components/home/Statement'
import { StickyCta } from '@/components/home/StickyCta'
import { getAllPosts } from '@/lib/blog/posts'
import { getAllCaseStudies } from '@/lib/case-studies/case-studies'
import { getServicesSchema, getWebPageSchema } from '@/lib/structured-data'
import { OG_IMAGE, POSITIONING, PROOF_LINE, SITE_NAME, SITE_TITLE, SITE_URL, X_HANDLE } from '@/lib/site-facts'

const SHARE_DESCRIPTION = `${POSITIONING}. For businesses of every kind. ${PROOF_LINE}.`

export const metadata: Metadata = {
  description: SHARE_DESCRIPTION,
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SHARE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    site: X_HANDLE,
    creator: X_HANDLE,
    title: 'GenosAI | Applied AI Engineering',
    description: 'AI systems that take the repetitive work off your team, with your people in control. For businesses of every kind.',
    images: [OG_IMAGE.url],
  },
}

// Structured data that describes this page. (The questions and their FAQPage data live on /faq.)
const jsonLdScripts = [...getServicesSchema(), getWebPageSchema()]

export default function Home() {
  const studies = getAllCaseStudies()

  return (
    <>
      {jsonLdScripts.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <main>
        <noscript>
          <style>{'.c3-rise{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        <CoreHero />
        <Stack />
        <AboutBand />
        <Industries />
        <ServicesBento />
        <Principles />
        <Engagement />
        <SelectedWork studies={studies} />
        <Statement text="We don't chase hype. We ship systems that work, and we say what we measured." emphasisFrom={9} />
        <Explore caseCount={studies.length} postCount={getAllPosts().length} />
        <BookCall />
        <StickyCta />
      </main>
    </>
  )
}
