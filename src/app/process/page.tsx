import type { Metadata } from 'next'
import Link from 'next/link'
import { ProcessStepper, type ProcessStep } from '@/components/process/ProcessStepper'
import { FaqList } from '@/components/site/FaqList'
import { Arrow, Block, CtaBand, Page, PageHead, Stats } from '@/components/site/Page'
import { ENGAGEMENT_STEPS, LANDING_FAQS, PRINCIPLES } from '@/lib/landing'
import { AI_SERVICE_DETAILS, WEB_SERVICE_DETAILS } from '@/lib/services'
import { FACT_TEXT, SITE_URL } from '@/lib/site-facts'
import './process.css'

const DESCRIPTION = `How a GenosAI engagement runs: a free 30-minute discovery call and a fixed quote, a company audit of ${FACT_TEXT.audit}, the build, and the launch. A person in the loop at every step; most projects ship in ${FACT_TEXT.delivery}.`

export const metadata: Metadata = {
  title: 'Process: Four Steps, One Fixed Quote',
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/process` },
}

const pageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'How GenosAI works',
  description: DESCRIPTION,
  url: `${SITE_URL}/process`,
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Process', item: `${SITE_URL}/process` },
    ],
  },
}

// What the client holds at the end of each step, in the order of ENGAGEMENT_STEPS.
const GETS: string[][] = [
  ['A ballpark figure on the call', 'A fixed quote and a delivery date, before any work starts', 'A first view of where your team\'s hours go'],
  [
    'Conversations with team members, managers and department heads',
    'A map of the process as it really runs today',
    'A decision on what to build, and what not to build',
    'The points where a person approves, agreed upfront',
    'A blueprint you approve before any code ships',
  ],
  [
    'A system built against your real tools',
    'Every edge case stress-tested',
    'Deployment in stages, so nothing breaks',
    'Regular progress updates, and working software early',
  ],
  [
    'The system deployed to production and documented, so your team can operate it',
    'Monitoring, and tuning on real usage',
    `A monthly retainer of ${FACT_TEXT.retainer}, for maintenance, optimization and the changes you ask for`,
  ],
]

const steps: ProcessStep[] = ENGAGEMENT_STEPS.map((step, i) => ({ ...step, gets: GETS[i] ?? [] }))

const QUESTIONS = [
  'What happens after the discovery call?',
  'How long until it is live?',
  'How do you prove it works before we rely on it?',
  'Does a person stay in control?',
  'Will our team have to learn a new tool?',
  'Do we need to maintain the system after launch?',
].flatMap((question) => LANDING_FAQS.filter((faq) => faq.question === question))

const TIMELINE_GROUPS = [
  { label: 'AI systems', services: AI_SERVICE_DETAILS },
  { label: 'Web engineering', services: WEB_SERVICE_DETAILS },
]

export default function ProcessPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <Page>
        <noscript>
          <style>{'.c3-rise{opacity:1!important;transform:none!important}'}</style>
        </noscript>

        <PageHead
          crumbs={[{ label: 'Process' }]}
          kicker="How we work"
          title={
            <>
              Four steps. <em>A fixed quote before the first line of code.</em>
            </>
          }
          lede="The same four steps on every project: a discovery call, a company audit, the build and the launch. You have a fixed quote before any work starts, and we talk to the people who do the work before we build anything."
        >
          <div className="c3-actions">
            <Link href="/strategy-call" className="c3-btn c3-mono">
              Book a discovery call <Arrow />
            </Link>
            <Link href="/pricing" className="c3-ghost c3-mono">
              See pricing
            </Link>
          </div>
        </PageHead>

        <Stats items={ENGAGEMENT_STEPS.map((step) => ({ value: step.figure, label: step.label }))} />

        <ProcessStepper steps={steps} />

        <Block
          id="checks"
          title="A person in the loop, at every step."
          intro="The system does the legwork and your team makes the calls. Four rules hold on every project."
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
          <p className="c3-block-more">
            <Link href="/case-studies" className="c3-ghost c3-mono">
              See how we test, in the case studies <Arrow />
            </Link>
          </p>
        </Block>

        <Block
          id="timelines"
          title="How long each system takes."
          intro="From the approved blueprint to a system running in production."
        >
          {TIMELINE_GROUPS.map((group) => (
            <div key={group.label} className="c3-pr-times">
              <h3 className="c3-mono">{group.label}</h3>
              <ul>
                {group.services.map((service) => (
                  <li key={service.slug}>
                    <Link href={`/services/${service.slug}`}>
                      <span>{service.name}</span>
                      <strong>{service.timeline}</strong>
                      <Arrow />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="c3-tiers-note">
            Times are for one system on its own. A project that combines several runs longer; most ship in{' '}
            {FACT_TEXT.delivery}.
          </p>
        </Block>

        <Block title="Questions." intro="Answered plainly.">
          <FaqList items={QUESTIONS} name="process-faq" />
        </Block>

        <CtaBand secondary={{ label: 'See pricing', href: '/pricing' }} />
      </Page>
    </>
  )
}
