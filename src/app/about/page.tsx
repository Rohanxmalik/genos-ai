import type { Metadata } from 'next'
import Link from 'next/link'
import { ReachMap } from '@/components/home/ReachMap'
import { Arrow, Block, CtaBand, Page, PageHead, Stats } from '@/components/site/Page'
import { INDUSTRY_WORK, PRINCIPLES, TECH_GROUPS, WHY } from '@/lib/landing'
import { AI_SERVICES, COUNTRIES, COUNTRIES_SHORT, FACTS, FACT_TEXT, LINKEDIN_URL, POSITIONING, PROOF_LINE, SITE_URL, X_URL } from '@/lib/site-facts'

const DESCRIPTION = `${POSITIONING}. An applied AI engineering firm founded in ${FACTS.foundedYear}. Founder-led: ${PROOF_LINE} (${COUNTRIES_SHORT}).`

export const metadata: Metadata = {
  title: 'About: Applied AI Engineering',
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/about` },
}

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About GenosAI',
  description: `${POSITIONING}. Founded in ${FACTS.foundedYear}. Founder-led: ${PROOF_LINE}.`,
  url: `${SITE_URL}/about`,
  publisher: {
    '@type': 'Organization',
    name: 'GenosAI',
    url: SITE_URL,
    foundingDate: String(FACTS.foundedYear),
    numberOfEmployees: { '@type': 'QuantitativeValue', minValue: 10, maxValue: 50 },
    areaServed: [...COUNTRIES],
    sameAs: [LINKEDIN_URL, X_URL],
  },
}

const stats = [
  { value: FACT_TEXT.projects, label: 'projects shipped' },
  { value: FACT_TEXT.clients, label: 'clients' },
  { value: FACT_TEXT.countries, label: `countries: ${COUNTRIES_SHORT}` },
  { value: FACT_TEXT.deliveryShort, label: 'typical delivery' },
]

const steps = [
  {
    title: 'Free discovery call',
    text: 'Thirty minutes. We learn where your team\'s hours go and give you a ballpark figure. No sales pressure and no vague proposal.',
  },
  {
    title: 'Fixed quote and timeline',
    text: 'A clear scope, a price and a delivery date before any work begins. Nothing starts without your explicit approval.',
  },
  {
    title: 'Company audit',
    text: `${FACT_TEXT.audit.replace(/^./, (c) => c.toUpperCase())} with the people who do the work: team members, managers and department heads. Then we decide what to build, and what not to build.`,
  },
  {
    title: 'Build, deploy and hand off',
    text: 'Built in sprints with regular updates and working software early, then deployed to production and documented, so your team can operate it.',
  },
]

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />
      <Page>
        <PageHead
          crumbs={[{ label: 'About' }]}
          kicker={`Founded ${FACTS.foundedYear} · founder-led`}
          title={
            <>
              Engineers who give your team <em>its time back.</em>
            </>
          }
          lede={`GenosAI is an applied AI engineering firm. We work with businesses of every kind: we find the part of the operation that is holding the team back, and engineer a system to carry it, with your people in control. ${PROOF_LINE}.`}
        />

        <Stats items={stats} />

        <Block
          id="people"
          title="What we believe."
          intro="We are not here to replace your people. We take the repetitive work off their desks, so the hours go back to the work that needs them."
        >
          <ul className="c3-why c3-why--page">
            {PRINCIPLES.map((principle) => (
              <li key={principle.title}>
                <p className="c3-mono c3-why-num">{principle.tag}</p>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block
          title="What we build."
          intro={`Custom systems, not templates, white-labeled tools or proofs of concept. Most projects ship in ${FACT_TEXT.delivery}, with a firm quote before work begins.`}
        >
          <ul className="c3-tiers">
            {AI_SERVICES.map((service) => (
              <li key={service.slug}>
                <h3>
                  <Link href={`/services/${service.slug}`}>{service.name}</Link>
                </h3>
                <p>{service.summary}</p>
                <strong>{service.timeline}</strong>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="How we work." intro="Four steps, the same on every project.">
          <ol className="c3-builds">
            {steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="c3-block-more">
            <Link href="/process" className="c3-ghost c3-mono">
              The process, step by step <Arrow />
            </Link>
          </p>
        </Block>

        <Block id="why" title="Why GenosAI." intro="We don't chase hype. We ship systems that work, and keep your people in charge of them.">
          <ul className="c3-why c3-why--page">
            {WHY.map((reason, i) => (
              <li key={reason.title}>
                <p className="c3-mono c3-why-num">0{i + 1}</p>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
                <p className="c3-mono c3-why-proof">{reason.proof}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="technology-stack" title="Technology stack." intro="Chosen per project for the problem, not the other way round.">
          <ul className="c3-tiers">
            {TECH_GROUPS.map((group) => (
              <li key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.tools.join(', ')}</p>
              </li>
            ))}
          </ul>
          <p className="c3-block-more">
            <Link href="/technology" className="c3-ghost c3-mono">
              The full stack <Arrow />
            </Link>
          </p>
        </Block>

        <Block
          id="where"
          title="Where we work."
          intro={`Headquartered in India, serving businesses in the ${COUNTRIES_SHORT}. Async communication, structured updates and overlap windows keep every project moving across time zones.`}
        >
          <ReachMap />
          <ul className="c3-chips c3-mono c3-where-chips">
            {COUNTRIES.map((country) => (
              <li key={country}>{country}</li>
            ))}
          </ul>
        </Block>

        <Block
          id="industries"
          title="Industries we serve."
          intro="Startups, SMBs and enterprise teams, in any industry where repetitive work slows the team down. Where the problem needs it we build computer vision, language pipelines, recommendation engines and automated decision systems for the industry."
        >
          <ul className="c3-fit c3-fit--page">
            {INDUSTRY_WORK.map((industry) => (
              <li key={industry.name}>
                <h3>{industry.name}</h3>
                <p>{industry.work}</p>
              </li>
            ))}
          </ul>
        </Block>

        <CtaBand secondary={{ label: 'See the services', href: '/services' }} />
      </Page>
    </>
  )
}
