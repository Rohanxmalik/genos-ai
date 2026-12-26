import type { Metadata } from 'next'
import Link from 'next/link'
import { TierExplorer, type TierGroup } from '@/components/pricing/TierExplorer'
import { FaqList } from '@/components/site/FaqList'
import { Arrow, Block, CtaBand, Page, PageHead, Stats } from '@/components/site/Page'
import { LANDING_FAQS, PROBLEM_COSTS } from '@/lib/landing'
import { AI_SERVICE_DETAILS, SERVICE_DETAILS, WEB_SERVICE_DETAILS } from '@/lib/services'
import { FACTS, FACT_TEXT, SITE_URL } from '@/lib/site-facts'
import './pricing.css'

// How we price, not what things cost: no price is published anywhere on the site. A visitor gets a
// ballpark figure on the discovery call and a fixed quote after it.
const DESCRIPTION = `How GenosAI prices: a ballpark figure on the free discovery call, a fixed quote before any work starts, and after launch a retainer of ${FACT_TEXT.retainer}. No hourly billing, no hidden fees.`

export const metadata: Metadata = {
  title: 'Pricing: A Fixed Quote Before Any Work Starts',
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/pricing` },
}

const pageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'How GenosAI prices',
  description: DESCRIPTION,
  url: `${SITE_URL}/pricing`,
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Pricing', item: `${SITE_URL}/pricing` },
    ],
  },
}

const GROUPS = [
  { label: 'AI systems', services: AI_SERVICE_DETAILS },
  { label: 'Web engineering', services: WEB_SERVICE_DETAILS },
]

// Only what the switcher shows is sent to the browser.
const TIER_GROUPS: TierGroup[] = GROUPS.map((group) => ({
  label: group.label,
  services: group.services.map(({ slug, name, navLabel, kicker, timeline, tiers }) => ({
    slug,
    name,
    navLabel,
    kicker,
    timeline,
    tiers,
  })),
}))

/** The three moments a price is given, in the order they happen. */
const MOMENTS = [
  {
    title: 'A ballpark on the discovery call',
    text: 'Thirty minutes, free. Once we know where your team’s hours go, we give you an approximate figure before the call ends.',
  },
  {
    title: 'A fixed quote before any work starts',
    text: 'Scope, price and delivery date, agreed upfront. Nothing starts without your approval, and there are no scope charges without a conversation first.',
  },
  {
    title: 'A retainer after launch',
    text: `${FACT_TEXT.retainer.replace(/^./, (c) => c.toUpperCase())}, for ${FACT_TEXT.retainerCovers}.`,
  },
]

/** What makes one build cost more than another. The same on every project. */
const DRIVERS = [
  {
    title: 'How many tools it connects',
    text: 'A pipeline across two tools is a different job from one across your CRM, ERP, inbox and accounting.',
  },
  {
    title: 'How much of the process it takes on',
    text: 'One step of a workflow, or all of it from first contact to hand-off.',
  },
  {
    title: 'The volume it handles',
    text: 'Conversations, calls, documents or records a day. More of them means more engineering for reliability.',
  },
  {
    title: 'Custom model work',
    text: 'Whether a standard model does the job, or the system needs training on your own data.',
  },
  {
    title: 'Channels and languages',
    text: 'Each channel your customers use, and each language they write or speak in.',
  },
  {
    title: 'Where a person steps in',
    text: 'The approvals, reviews and hand-offs your team wants, built into the system.',
  },
]

// What every quote includes, in the words the site already uses on its About page and in its answers.
const INCLUDED = [
  { title: 'One fixed price.', text: 'A price and a timeline agreed upfront, before any work begins.' },
  { title: 'No hourly billing.', text: 'And no scope charges without a conversation first.' },
  {
    title: 'Production, documented.',
    text: 'Deployed to production and documented, so your team can operate it from day one.',
  },
  {
    title: 'A person in the loop.',
    text: 'The points where someone on your team approves are part of the scope, not an extra.',
  },
  { title: 'A free discovery call.', text: 'We work out the number that matters for your problem before quoting. No commitment.' },
]

const QUESTIONS = [
  'What does a GenosAI system cost?',
  'Is the monthly retainer optional?',
  'Do we need to maintain the system after launch?',
  'What results should we expect?',
  'What happens on the discovery call?',
].flatMap((question) => LANDING_FAQS.filter((faq) => faq.question === question))

export default function PricingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <Page>
        <PageHead
          crumbs={[{ label: 'Pricing' }]}
          kicker="How we price"
          title={
            <>
              Priced <em>before we start.</em>
            </>
          }
          lede="We do not publish a price list, because no two operations are the same. You get a ballpark figure on the discovery call and a fixed quote before any work starts."
        >
          <div className="c3-actions">
            <Link href="/strategy-call" className="c3-btn c3-mono">
              Book a discovery call <Arrow />
            </Link>
            <Link href="/process" className="c3-ghost c3-mono">
              How we work
            </Link>
          </div>
        </PageHead>

        <div className="c3-pc-stats">
          <Stats
            items={[
              { value: '30 min', label: 'free discovery call, with a ballpark figure' },
              { value: '1', label: 'fixed quote before any work starts' },
              { value: `${FACTS.retainerPercent}%`, label: 'of the build price a month, for the retainer after launch' },
              { value: '0', label: 'hourly billing or hidden fees' },
            ]}
          />
        </div>

        <Block id="how" title="How the price is set." intro="Three moments, in this order.">
          <ol className="c3-builds">
            {MOMENTS.map((moment) => (
              <li key={moment.title}>
                <h3>{moment.title}</h3>
                <p>{moment.text}</p>
              </li>
            ))}
          </ol>
        </Block>

        <Block id="drivers" title="What moves the price." intro="The same six things on every project.">
          <ul className="c3-fit c3-fit--page">
            {DRIVERS.map((driver) => (
              <li key={driver.title}>
                <h3>{driver.title}</h3>
                <p>{driver.text}</p>
              </li>
            ))}
          </ul>
        </Block>

        <section className="c3-pc-section" aria-labelledby="pc-scopes-title">
          <div className="c3-pc-head">
            <h2 className="c3-h2" id="pc-scopes-title">
              {SERVICE_DETAILS.length} systems. <em>Three scopes each.</em>
            </h2>
            <p className="c3-lede">
              Pick a system to see how its scope grows. Each one is quoted for your operation, not taken from a list.
            </p>
          </div>
          <TierExplorer groups={TIER_GROUPS} initial="applied-ai-engineering" />
        </section>

        <section className="c3-pc-section" aria-labelledby="pc-cost-title">
          <div className="c3-pc-head">
            <h2 className="c3-h2" id="pc-cost-title">
              What slow operations cost <em>before we arrive.</em>
            </h2>
            <p className="c3-lede">
              Four figures from published research, across very different businesses. Each is the kind of cost a
              system is built to take off a team.
            </p>
          </div>
          <ul className="c3-costs">
            {PROBLEM_COSTS.map((cost) => (
              <li key={cost.figure}>
                <p className="c3-cost-figure">{cost.figure}</p>
                <p className="c3-cost-text">{cost.text}</p>
                <p className="c3-cost-source c3-mono">{cost.source}</p>
              </li>
            ))}
          </ul>
          <div className="c3-price">
            <div>
              <p className="c3-kicker c3-mono">Against that</p>
              <p className="c3-price-line">
                One fixed quote, agreed <strong>before any work starts</strong>.
              </p>
              <p className="c3-price-sub">
                A ballpark figure on the free discovery call. Most projects are live in {FACT_TEXT.delivery}.
              </p>
            </div>
            <Link href="/strategy-call" className="c3-btn c3-mono">
              Book a discovery call <Arrow />
            </Link>
          </div>
        </section>

        <Block id="retainer" title="Two prices. Nothing hidden." intro="One for the build, one for looking after it.">
          <dl className="c3-shift">
            <div>
              <dt className="c3-mono">The build</dt>
              <dd>One fixed price, quoted before any work starts. A ballpark on the discovery call, the fixed quote after it.</dd>
            </div>
            <div>
              <dt className="c3-mono">After launch</dt>
              <dd>
                A monthly retainer of {FACT_TEXT.retainer}, for {FACT_TEXT.retainerCovers}.
              </dd>
            </div>
          </dl>
          <p className="c3-tiers-note">{FACT_TEXT.retainerRule}</p>
        </Block>

        <Block title="What every quote includes." intro="The same on every project, whatever its size.">
          <ul className="c3-marks">
            {INCLUDED.map((item) => (
              <li key={item.title}>
                <p style={{ margin: 0 }}>
                  <strong>{item.title}</strong> <span>{item.text}</span>
                </p>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Questions." intro="Answered plainly.">
          <FaqList items={QUESTIONS} name="pricing-faq" />
        </Block>

        <CtaBand secondary={{ label: 'How we work', href: '/process' }} />
      </Page>
    </>
  )
}
