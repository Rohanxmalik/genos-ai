// JSON-LD Structured Data for GenosAI — GEO Optimization

import { FAQS } from '@/lib/faq'
import {
  ALL_SERVICES,
  CONTACT_EMAIL as SITE_EMAIL,
  COUNTRIES,
  FACTS,
  LINKEDIN_URL,
  POSITIONING,
  PROOF_LINE,
  SITE_NAME,
  SITE_URL,
  X_URL,
} from '@/lib/site-facts'

export const SITE_DESCRIPTION = `${POSITIONING}. For businesses of every kind. Founder-led: ${PROOF_LINE}.`

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/genosai-logo.png`,
    description: SITE_DESCRIPTION,
    email: SITE_EMAIL,
    foundingDate: String(FACTS.foundedYear),
    numberOfEmployees: {
      '@type': 'QuantitativeValue',
      minValue: 10,
      maxValue: 50,
    },
    areaServed: [...COUNTRIES],
    sameAs: [LINKEDIN_URL, X_URL],
    contactPoint: {
      '@type': 'ContactPoint',
      email: SITE_EMAIL,
      contactType: 'sales',
      availableLanguage: 'English',
    },
    knowsAbout: [
      'Artificial Intelligence',
      'Machine Learning',
      'Natural Language Processing',
      'Conversational AI',
      'Real-Time Speech AI',
      'Workflow Automation',
      'Business Process Automation',
      'Retrieval-Augmented Generation',
      'Multi-Agent Systems',
      'Lead Qualification',
      'CRM Integration',
      'Computer Vision',
      'Document Intelligence',
      'Enterprise AI Solutions',
    ],
  }
}

export function getServicesSchema() {
  return ALL_SERVICES.map((service) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.name,
    provider: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    description: service.summary,
    url: `${SITE_URL}/services/${service.slug}`,
    areaServed: [...COUNTRIES],
  }))
}

export function getFAQSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function getReviewSchema() {
  const reviews = [
    {
      name: 'Sarah M.',
      text: "GenosAI didn't just build us an automation. They rebuilt how our sales team operates. The AI calling agent they deployed handles what used to take three people. It's been a game-changer.",
    },
    {
      name: 'Ahmed R.',
      text: 'We went from spreadsheets and manual follow-ups to a fully automated pipeline in less than three weeks. The team at GenosAI understood our business from day one.',
    },
    {
      name: 'James L.',
      text: 'The chatbot they built handles 70% of our customer queries without human intervention. Our support team finally has time to focus on complex issues. Brilliant work.',
    },
    {
      name: 'Priya K.',
      text: 'We needed a custom AI agent for lead qualification. GenosAI delivered in two weeks. It books meetings, scores leads, and syncs everything to our CRM automatically.',
    },
    {
      name: 'Daniel T.',
      text: 'Their workflow automation cut our onboarding time from 5 days to 6 hours. The ROI was obvious within the first month. Absolutely worth every penny.',
    },
    {
      name: 'Fatima H.',
      text: 'GenosAI integrated our CRM, email, and invoicing into one seamless pipeline. What used to take our team hours now runs on autopilot.',
    },
    {
      name: 'Marcus W.',
      text: 'We were skeptical about AI chatbots, but the one GenosAI built actually sounds human. Our conversion rate jumped 35% in the first quarter.',
    },
    {
      name: 'Ananya S.',
      text: 'They automated our entire reporting pipeline. What used to take two analysts a full day now generates itself every morning at 7am. Incredible.',
    },
    {
      name: 'Tom B.',
      text: "The AI voice agent GenosAI built handles 200+ outbound calls a day with better results than our previous cold-calling team. It's transformed our outreach.",
    },
  ]

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '23',
      bestRating: '5',
    },
    review: reviews.map((r) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.name },
      reviewBody: r.text,
      reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
    })),
  }
}

export function getWebPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'GenosAI | AI Automation Agency | Custom AI Systems for Business',
    description:
      SITE_DESCRIPTION,
    url: SITE_URL,
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: SITE_URL,
        },
      ],
    },
  }
}
