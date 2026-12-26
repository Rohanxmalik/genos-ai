import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FaqList } from '@/components/site/FaqList'
import { Arrow, Block, CtaBand, Page, PageHead, Stats } from '@/components/site/Page'
import { getCaseStudyBySlug } from '@/lib/case-studies/case-studies'
import { PRINCIPLES } from '@/lib/landing'
import { SERVICE_DETAILS, getService } from '@/lib/services'
import { COUNTRIES, FACT_TEXT, SITE_URL } from '@/lib/site-facts'

// Only the listed services exist; anything else is a 404
export const dynamicParams = false

export function generateStaticParams() {
  return SERVICE_DETAILS.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = getService(slug)
  if (!service) return { title: 'Service not found' }
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `${SITE_URL}/services/${service.slug}` },
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getService(slug)
  if (!service) notFound()
  const proof = service.proof ? getCaseStudyBySlug(service.proof) : null

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.name,
    name: service.name,
    description: service.summary,
    provider: { '@type': 'Organization', name: 'GenosAI', url: SITE_URL },
    url: `${SITE_URL}/services/${service.slug}`,
    areaServed: [...COUNTRIES],
  }
  // exactly the questions shown on the page
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Page>
        <PageHead
          crumbs={[{ label: 'Services', href: '/services' }, { label: service.name }]}
          kicker={service.kicker}
          title={service.headline}
          lede={service.summary}
        >
          <ul className="c3-chips c3-mono">
            <li className="is-key">Live in {service.timeline}</li>
            <li>Ballpark on the discovery call</li>
            <li>Fixed quote before work starts</li>
          </ul>
          <div className="c3-actions">
            <Link href="/strategy-call" className="c3-btn c3-mono">
              Book a discovery call <Arrow />
            </Link>
            <Link href="/process" className="c3-ghost c3-mono">
              How we work
            </Link>
          </div>
        </PageHead>

        <Stats items={service.stats} />

        <Block title="What changes for your team." intro="The system takes the repetitive part. Your people keep the part that needs them.">
          <dl className="c3-shift">
            <div>
              <dt className="c3-mono">It takes over</dt>
              <dd>{service.relief}</dd>
            </div>
            <div>
              <dt className="c3-mono">Your team keeps</dt>
              <dd>{service.keeps}</dd>
            </div>
          </dl>
        </Block>

        <Block title="What we build." intro={service.name}>
          <ol className="c3-builds">
            {service.builds.map((build) => (
              <li key={build.title}>
                <h3>{build.title}</h3>
                <p>{build.text}</p>
              </li>
            ))}
          </ol>
        </Block>

        <Block title="Is this your problem?" intro="It is the right fit if you recognize most of these.">
          <ul className="c3-marks">
            {service.fit.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Block>

        <Block
          title="How it is scoped."
          intro={`Three typical scopes. You get a ballpark figure on the discovery call and a fixed quote before any work starts. After launch, the retainer is ${FACT_TEXT.retainer}.`}
        >
          <ul className="c3-tiers">
            {service.tiers.map((tier) => (
              <li key={tier.name}>
                <h3>{tier.name}</h3>
                <p>{tier.detail}</p>
              </li>
            ))}
          </ul>
          <ul className="c3-chips c3-mono" aria-label="Built with">
            {service.stack.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </Block>

        <Block title="A person stays in charge." intro="Four rules hold on every system we build.">
          <ul className="c3-why c3-why--page">
            {PRINCIPLES.map((principle) => (
              <li key={principle.title}>
                <p className="c3-mono c3-why-num">{principle.tag}</p>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </li>
            ))}
          </ul>
          {proof && (
            <p className="c3-block-more">
              <Link href={`/case-studies/${proof.slug}`} className="c3-ghost c3-mono">
                An example: {proof.category} for {proof.industry.replace(/^./, (c) => c.toLowerCase())} <Arrow />
              </Link>
            </p>
          )}
        </Block>

        <Block title="Questions." intro="Answered plainly.">
          <FaqList items={service.faqs} name="service-faq" />
        </Block>

        <CtaBand secondary={{ label: 'All services', href: '/services' }} />
      </Page>
    </>
  )
}
