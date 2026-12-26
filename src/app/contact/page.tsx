import type { Metadata } from 'next'
import Link from 'next/link'
import { ReachMap } from '@/components/home/ReachMap'
import { BookForm } from '@/components/site/BookForm'
import { Arrow, Page, PageHead } from '@/components/site/Page'
import { LANDING_FAQS } from '@/lib/landing'
import { CONTACT_EMAIL, COUNTRIES, COUNTRIES_SHORT, FACT_TEXT, FOUNDERS, LINKEDIN_URL, PROOF_LINE, SITE_NAME, SITE_URL } from '@/lib/site-facts'
import './contact.css'

const DESCRIPTION = `Contact GenosAI by email, LinkedIn or the form. We reply within 24 hours, the discovery call is free, and you get a fixed quote before any work starts.`

export const metadata: Metadata = {
  title: 'Contact',
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/contact` },
}

const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: `Contact ${SITE_NAME}`,
  description: DESCRIPTION,
  url: `${SITE_URL}/contact`,
  mainEntity: {
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    email: CONTACT_EMAIL,
    sameAs: [LINKEDIN_URL],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: CONTACT_EMAIL,
      url: `${SITE_URL}/contact`,
      areaServed: [...COUNTRIES],
    },
  },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Contact', item: `${SITE_URL}/contact` },
    ],
  },
}

// `href` is empty for a founder whose LinkedIn address has not been added yet (see FOUNDERS in
// site-facts): the row then shows the name without a link.
type Channel = { label: string; value: string; note: string; href: string; external?: boolean }

const CHANNELS: Channel[] = [
  { label: 'Email', value: CONTACT_EMAIL, note: 'We reply within 24 hours', href: `mailto:${CONTACT_EMAIL}` },
  ...FOUNDERS.map((person) => ({
    label: 'LinkedIn',
    value: person.name,
    note: person.linkedin ? `${person.role} · connect on LinkedIn` : person.role,
    href: person.linkedin,
    external: true,
  })),
  { label: 'LinkedIn', value: 'GenosAI', note: 'Company page', href: LINKEDIN_URL, external: true },
]

const NEXT_STEPS = [
  { figure: '24 h', title: 'We reply within 24 hours', text: 'The people you talk to are the people who build your system.' },
  {
    figure: 'Free',
    title: 'A free 30-minute discovery call',
    text: 'We look at your current workflows and tools, and find where the hours and the delays are.',
  },
  {
    figure: '1',
    title: 'A fixed quote before any work starts',
    text: `A ballpark on the call, then the fixed quote. A company audit of ${FACT_TEXT.audit} follows, before we build anything.`,
  },
]

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }} />
      <Page>
        <PageHead
          crumbs={[{ label: 'Contact' }]}
          kicker="Contact"
          title={
            <>
              Tell us where the hours go. <em>We reply within 24 hours.</em>
            </>
          }
          lede="Write by email, LinkedIn or the form. The people you talk to are the people who build your system."
        />

        <div className="c3-ct-grid">
          <div className="c3-ct-left">
            <section className="c3-ct-reach" aria-labelledby="channels-title">
              <h2 className="c3-mono c3-ct-label" id="channels-title">
                Reach us directly
              </h2>
              <ul className="c3-ct-channels">
                {CHANNELS.map((channel) => {
                  const body = (
                    <>
                      <span className="c3-mono">{channel.label}</span>
                      <span className="c3-ct-value">
                        <strong>{channel.value}</strong>
                        <span>{channel.note}</span>
                      </span>
                    </>
                  )
                  return (
                    <li key={channel.value}>
                      {channel.href ? (
                        <a
                          className="c3-ct-row"
                          href={channel.href}
                          {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        >
                          {body}
                          <Arrow />
                          {channel.external && <span className="c3-sr"> (opens in a new tab)</span>}
                        </a>
                      ) : (
                        <div className="c3-ct-row">{body}</div>
                      )}
                    </li>
                  )
                })}
              </ul>
            </section>

            <section className="c3-ct-next" aria-labelledby="next-title">
              <h2 className="c3-mono c3-ct-label" id="next-title">
                What happens next
              </h2>
              <ol className="c3-ct-steps">
                {NEXT_STEPS.map((step) => (
                  <li key={step.title}>
                    <strong>{step.figure}</strong>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <section className="c3-ct-right" aria-labelledby="form-title">
            <h2 className="c3-mono c3-ct-label" id="form-title">
              Or send the details
            </h2>
            <div className="c3-form-card">
              <BookForm withPhone />
            </div>
            <p className="c3-mono c3-ct-proof">{PROOF_LINE}</p>
          </section>
        </div>

        <section className="c3-ct-where" aria-labelledby="where-title">
          <div className="c3-reach">
            <h2 className="c3-h2" id="where-title">
              Built in India. <em>Running in {FACT_TEXT.countries} countries.</em>
            </h2>
            <div className="c3-reach-text">
              <p>
                {SITE_NAME} is headquartered in India and serves businesses in the {COUNTRIES_SHORT}.
              </p>
              <p>Async communication, structured updates and overlap windows keep every project moving across time zones.</p>
            </div>
          </div>

          <ReachMap />

          <div className="c3-ct-countries">
            <p className="c3-mono c3-reach-label">{FACT_TEXT.countries} countries</p>
            <ul className="c3-chips c3-mono">
              {COUNTRIES.map((country) => (
                <li key={country}>{country}</li>
              ))}
            </ul>
          </div>
        </section>

        <div className="c3-ct-more">
          <p>Prefer to go straight to the call, or want answers first?</p>
          <div>
            <Link href="/strategy-call" className="c3-ghost c3-mono">
              Book a discovery call <Arrow />
            </Link>
            <Link href="/faq" className="c3-ghost c3-mono">
              Read the {LANDING_FAQS.length} questions <Arrow />
            </Link>
          </div>
        </div>
      </Page>
    </>
  )
}
