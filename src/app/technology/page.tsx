import { Fragment } from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Spotlight } from '@/components/home/Spotlight'
import { FaqList } from '@/components/site/FaqList'
import { Arrow, Block, CtaBand, Page, PageHead, Stats } from '@/components/site/Page'
import { LANDING_FAQS, PRINCIPLES, TECH_GROUPS } from '@/lib/landing'
import { SERVICE_DETAILS, getService } from '@/lib/services'
import { SITE_NAME, SITE_URL } from '@/lib/site-facts'
import './technology.css'

const TOOL_COUNT = TECH_GROUPS.reduce((sum, group) => sum + group.tools.length, 0)

const DESCRIPTION = `The models, automation tools and infrastructure GenosAI builds on: ${TOOL_COUNT} tools across ${TECH_GROUPS.length} layers, chosen per project for the problem.`

export const metadata: Metadata = {
  title: 'Technology Stack',
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/technology` },
}

const pageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: `Technology stack | ${SITE_NAME}`,
  description: DESCRIPTION,
  url: `${SITE_URL}/technology`,
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Technology', item: `${SITE_URL}/technology` },
    ],
  },
}

/** Tools that have a logo file in public/images/icons. */
const LOGOS: Record<string, string> = {
  'OpenAI GPT-4o': 'openai',
  'Anthropic Claude': 'anthropic',
  'Google Gemini': 'googlegemini',
  'Meta LLaMA': 'meta',
  Mistral: 'mistralai',
  n8n: 'n8n',
  'Next.js': 'nextdotjs',
  React: 'react',
  'Node.js': 'nodedotjs',
  Python: 'python',
  Supabase: 'supabase',
  Vercel: 'vercel',
  AWS: 'aws',
  Docker: 'docker',
  'GitHub Actions': 'github',
}

// "6 language model families we build on …", as the applied AI engineering page states it
const families = getService('applied-ai-engineering')?.stats.find((stat) => stat.label.includes('language model families'))
const technologyFaq = LANDING_FAQS.filter((faq) => faq.question === 'Which technologies do you build on?')

// a space that never breaks: keeps a link's arrow on the same line as its last word
const NBSP = '\u00A0'

function Tool({ name }: { name: string }) {
  const logo = LOGOS[name]
  return (
    <li>
      {logo && <Image src={`/images/icons/${logo}.svg`} alt="" width={14} height={14} unoptimized />}
      {name}
    </li>
  )
}

export default function TechnologyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <Page>
        <PageHead
          crumbs={[{ label: 'Technology' }]}
          kicker="The stack"
          title={
            <>
              Built on tools we trust. <em>Chosen per project.</em>
            </>
          }
          lede="Chosen per project for the problem, not the other way round. Whatever the stack, a person on your team stays in control of what it does."
        />

        <Stats
          items={[
            { value: String(TOOL_COUNT), label: 'tools in the stack' },
            ...(families ? [{ value: families.value, label: 'language model families we build on' }] : []),
            { value: String(TECH_GROUPS.length), label: 'layers: models, automation, infrastructure' },
            { value: String(SERVICE_DETAILS.length), label: 'systems we build on it' },
          ]}
        />

        <section className="c3-tk-layers" aria-labelledby="layers-title">
          <div className="c3-tk-head">
            <h2 className="c3-h2" id="layers-title">
              {TECH_GROUPS.length} layers. <em>One system.</em>
            </h2>
          </div>

          <ul className="c3-tk-bento">
            {TECH_GROUPS.map((group, i) => (
              <Fragment key={group.title}>
                <li className={i === 0 ? 'c3-tk-tile c3-tk-tile--wide' : 'c3-tk-tile'}>
                  <Spotlight className="c3-tk-card">
                    <p className="c3-mono c3-tk-index">
                      <span>0{i + 1}</span> Layer
                      <b>{group.tools.length} tools</b>
                    </p>
                    <h3>{group.title}</h3>
                    <p className="c3-tk-text">{group.text}</p>
                    <ul className="c3-chips c3-mono c3-tk-tools">
                      {group.tools.map((tool) => (
                        <Tool key={tool} name={tool} />
                      ))}
                    </ul>
                  </Spotlight>
                </li>

                {/* the model count sits beside the models layer */}
                {i === 0 && families && (
                  <li className="c3-tk-tile c3-tk-tile--figure">
                    <Spotlight className="c3-tk-card c3-tk-card--figure">
                      <p className="c3-mono c3-tk-index">Model families</p>
                      <p className="c3-tk-figure">{families.value}</p>
                      <p className="c3-tk-text">{families.label.replace(/^./, (c) => c.toUpperCase())}.</p>
                    </Spotlight>
                  </li>
                )}
              </Fragment>
            ))}
          </ul>

          <ul className="c3-tk-practice">
            {PRINCIPLES.map((principle) => (
              <li key={principle.title}>
                <Spotlight className="c3-tk-card c3-tk-card--small">
                  <p className="c3-mono c3-tk-kind">{principle.tag}</p>
                  <p className="c3-tk-quote">
                    <strong>{principle.title}.</strong> {principle.text}
                  </p>
                </Spotlight>
              </li>
            ))}
          </ul>
        </section>

        <Block
          id="by-system"
          title="What each system is built with."
          intro={`All ${SERVICE_DETAILS.length} systems, each with the tools its page names.`}
        >
          <ul className="c3-tk-list">
            {SERVICE_DETAILS.map((service) => (
              <li key={service.slug}>
                <div>
                  <p className="c3-mono">{service.group === 'ai' ? 'AI system' : 'Web engineering'}</p>
                  <h3>
                    <Link href={`/services/${service.slug}`}>
                      {service.name}
                      {NBSP}
                      <Arrow />
                    </Link>
                  </h3>
                </div>
                <ul className="c3-chips c3-mono">
                  {service.stack.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Block>

        <p className="c3-block-more">
          <Link href="/case-studies" className="c3-ghost c3-mono">
            The stacks behind our larger builds, in the case studies <Arrow />
          </Link>
        </p>

        {technologyFaq.length > 0 && (
          <Block title="The full list, in one answer." intro={`One of the ${LANDING_FAQS.length} questions buyers ask before booking.`}>
            <FaqList items={technologyFaq} name="technology-faq" />
            <Link href="/faq" className="c3-ghost c3-mono c3-tk-all">
              All {LANDING_FAQS.length} questions <Arrow />
            </Link>
          </Block>
        )}

        <CtaBand secondary={{ label: 'See the services', href: '/services' }} />
      </Page>
    </>
  )
}
