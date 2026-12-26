import type { Metadata } from 'next'
import Link from 'next/link'
import { Spotlight } from '@/components/home/Spotlight'
import { CtaBand, Page, PageHead, Stats } from '@/components/site/Page'
import { AI_SERVICE_DETAILS, SERVICE_DETAILS, WEB_SERVICE_DETAILS, type ServiceDetail } from '@/lib/services'
import { FACT_TEXT, PROOF_LINE, SITE_URL } from '@/lib/site-facts'

export const metadata: Metadata = {
  title: 'Services: Applied AI Engineering',
  description: `The AI systems GenosAI engineers, each with the repetitive work it takes off a team and what stays with your people. A fixed quote before any work starts. Typical delivery: ${FACT_TEXT.delivery}.`,
  alternates: { canonical: `${SITE_URL}/services` },
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'GenosAI Services',
  description: 'AI engineering and web development services offered by GenosAI',
  url: `${SITE_URL}/services`,
  numberOfItems: SERVICE_DETAILS.length,
  itemListElement: SERVICE_DETAILS.map((s, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: s.name,
    url: `${SITE_URL}/services/${s.slug}`,
    description: s.summary,
  })),
}

// the shortest and longest delivery times among the services listed below, e.g. "1–6 mo"
const months = SERVICE_DETAILS.flatMap((s) => (s.timeline.match(/\d+/g) ?? []).map(Number))
const DELIVERY_RANGE = `${Math.min(...months)}–${Math.max(...months)} mo`

function ServiceCard({ service }: { service: ServiceDetail }) {
  return (
    <li>
      <Spotlight className="c3-card">
        <p className="c3-case-tag c3-mono">{service.kicker}</p>
        <h2>
          <Link href={`/services/${service.slug}`}>{service.name}</Link>
        </h2>
        <p>{service.relief}</p>
        <p className="c3-card-keeps">
          <span className="c3-mono">Your team keeps</span> {service.keeps}
        </p>
        <div className="c3-card-foot c3-mono">
          <strong>Live in {service.timeline}</strong>
          <span>Fixed quote first</span>
        </div>
      </Spotlight>
    </li>
  )
}

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Page>
        <PageHead
          crumbs={[{ label: 'Services' }]}
          kicker={
            <>
              <span>{String(SERVICE_DETAILS.length).padStart(2, '0')}</span> Systems we build
            </>
          }
          title={
            <>
              Built around your team. <em>Quoted before we start.</em>
            </>
          }
          lede={`Each system takes a kind of repetitive work off your team and leaves your people in charge. Production-grade, built for your processes and tools. ${PROOF_LINE}.`}
        />

        <Stats
          items={[
            { value: '30 min', label: 'free discovery call, with a ballpark figure' },
            { value: DELIVERY_RANGE, label: 'delivery, depending on the system' },
            { value: '1', label: 'fixed quote before any work starts' },
          ]}
        />

        <p className="c3-group c3-mono">AI systems</p>
        <ul className="c3-cards">
          {AI_SERVICE_DETAILS.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </ul>

        <p className="c3-group c3-mono">Web engineering</p>
        <ul className="c3-cards">
          {WEB_SERVICE_DETAILS.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </ul>

        <CtaBand />
      </Page>
    </>
  )
}
