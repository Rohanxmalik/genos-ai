import type { Metadata } from 'next'
import Link from 'next/link'
import { FaqExplorer, type FaqCategory, type FaqEntry } from '@/components/faq/FaqExplorer'
import { Arrow, Block, CtaBand, Page, PageHead } from '@/components/site/Page'
import { LANDING_FAQS } from '@/lib/landing'
import { SERVICE_DETAILS } from '@/lib/services'
import { SITE_NAME, SITE_URL } from '@/lib/site-facts'
import './faq.css'

const DESCRIPTION = `${LANDING_FAQS.length} questions buyers ask GenosAI before booking, answered plainly: whether a person stays in control, how we price, timelines, how we prove a system works, technologies and maintenance.`

export const metadata: Metadata = {
  title: 'FAQ: Cost, Timelines and How We Work',
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/faq` },
}

// Exactly the questions shown on this page, so the page and the search data can never disagree.
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  name: `Frequently asked questions | ${SITE_NAME}`,
  url: `${SITE_URL}/faq`,
  mainEntity: LANDING_FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'FAQ', item: `${SITE_URL}/faq` },
  ],
}

const CATEGORIES: FaqCategory[] = [
  { key: 'cost', label: 'Cost and timing' },
  { key: 'work', label: 'How we work' },
  { key: 'build', label: 'What we build' },
]

// Topic of each question, by its exact wording. A question that is not listed here (one added
// later, say) lands under "What we build", so it is never left off the page.
const TOPIC: Record<string, string> = {
  'What does a GenosAI system cost?': 'cost',
  'How long until it is live?': 'cost',
  'What results should we expect?': 'cost',
  'Is the monthly retainer optional?': 'cost',
  'How do you prove it works before we rely on it?': 'work',
  'Will our team have to learn a new tool?': 'work',
  'Do you work across time zones?': 'work',
  'What happens on the discovery call?': 'work',
  'What happens after the discovery call?': 'work',
  'Do we need to maintain the system after launch?': 'work',
  'Will this replace our staff?': 'work',
  'Does a person stay in control?': 'work',
  'We are not a tech company. Can you still help?': 'build',
  'What is GenosAI?': 'build',
  'Can your systems place and answer phone calls?': 'build',
  'Which technologies do you build on?': 'build',
  'How are you different from other AI agencies?': 'build',
  'Which industries do you work with?': 'build',
}

const ENTRIES: FaqEntry[] = LANDING_FAQS.map((faq) => ({ ...faq, category: TOPIC[faq.question] ?? 'build' }))

const SERVICE_QUESTIONS = SERVICE_DETAILS.reduce((sum, service) => sum + service.faqs.length, 0)

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {/* Without JavaScript nothing can be clicked open, so every answer is shown and the controls are put away. */}
      <noscript>
        <style>{'.c3-fq .c3-faq-panel{grid-template-rows:1fr!important}.c3-fq-side{display:none!important}.c3-fq{grid-template-columns:minmax(0,1fr)!important}'}</style>
      </noscript>
      <Page>
        <PageHead
          crumbs={[{ label: 'FAQ' }]}
          kicker="Before you book"
          title={
            <>
              {LANDING_FAQS.length} questions, <em>answered plainly.</em>
            </>
          }
          lede="Whether it replaces anyone, who stays in control, what it costs, how long it takes and what happens after launch. Filter by topic or search for a word."
        />

        <FaqExplorer items={ENTRIES} categories={CATEGORIES} />

        <Block
          id="by-system"
          title="Questions about one system."
          intro={`Each of the ${SERVICE_DETAILS.length} systems has its own questions on its page: ${SERVICE_QUESTIONS} more answers in all.`}
        >
          <ul className="c3-fq-systems">
            {SERVICE_DETAILS.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`}>
                  <span>{service.name}</span>
                  <span className="c3-mono">{service.faqs.length} questions</span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </Block>

        <CtaBand
          title={
            <>
              Still have a question? <em>Ask the engineers.</em>
            </>
          }
          secondary={{ label: 'Contact us', href: '/contact' }}
        />
      </Page>
    </>
  )
}
