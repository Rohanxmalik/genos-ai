// The home page below the core. It is the way in, not the whole site: who we are, who we work with,
// what we build, how a system treats the people around it, how an engagement runs, a few pieces of
// work as examples and an index of every other page. The detail lives on those pages (/services,
// /pricing, /process, /technology, /about, /faq, /case-studies).
// Server-rendered; only the small moving bits are client code.

import type { CSSProperties } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { CaseStudy } from '@/lib/case-studies/case-studies'
import { Spotlight } from './Spotlight'
import { CASE_COLORS, ENGAGEMENT_STEPS, INDUSTRY_WORK, LANDING_FAQS, PRINCIPLES, TECH_GROUPS } from '@/lib/landing'
import { AI_SERVICE_DETAILS, SERVICE_DETAILS, WEB_SERVICE_DETAILS, type ServiceDetail } from '@/lib/services'
import { FACTS, FACT_TEXT } from '@/lib/site-facts'
import { NumberTicker } from './NumberTicker'
import { Rise } from './Rise'

export function Arrow() {
  return (
    <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
      <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

function Head({ index, kicker, title, children }: { index: string; kicker: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <Rise className="c3-head">
      <p className="c3-kicker c3-mono">
        <span>{index}</span> {kicker}
      </p>
      <h2 className="c3-h2">{title}</h2>
      {children && <p className="c3-lede">{children}</p>}
    </Rise>
  )
}

const NUMBER_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten']

/**
 * A few of the larger builds as plain rows (after 21st.dev's "Selected Work Scroll"). They are
 * examples of how we work, so a row shows the study's descriptive name, not its headline: the
 * headline and the numbers are on the study's own page.
 */
export function SelectedWork({ studies }: { studies: CaseStudy[] }) {
  return (
    <section id="work" className="c3-section c3-section--line" aria-labelledby="work-title">
      <div className="c3-wrap">
        <div className="c3-head-row">
          <Head
            index="06"
            kicker="Selected work"
            title={
              <span id="work-title">
                Some of the larger builds, <em>written up in full.</em>
              </span>
            }
          >
            Most of our {FACT_TEXT.projects} projects are smaller than these. These are the ones we have documented
            end to end, as examples of how we work.
          </Head>
          <Rise index={1}>
            <Link href="/case-studies" className="c3-ghost c3-mono">
              All {studies.length} case studies <Arrow />
            </Link>
          </Rise>
        </div>

        <ol className="c3-work">
          {studies.slice(0, 3).map((study, i) => (
            <Rise as="li" key={study.slug} index={i}>
              <Link
                href={`/case-studies/${study.slug}`}
                className="c3-work-row"
                style={{ '--c': CASE_COLORS[study.slug] ?? '#ecebe6' } as CSSProperties}
              >
                <span className="c3-work-num c3-mono">0{i + 1}</span>
                <span className="c3-work-main">
                  <span className="c3-work-tag c3-mono">
                    <i aria-hidden="true" />
                    {study.industry}
                  </span>
                  <strong>{study.seoTitle}</strong>
                </span>
                <Arrow />
              </Link>
            </Rise>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Tile({ service, className = '', index }: { service: ServiceDetail; className?: string; index: number }) {
  return (
    <Rise as="li" className={className} index={index % 3}>
      <Spotlight className="c3-tile">
        <p className="c3-case-tag c3-mono">{service.kicker}</p>
        <h3>
          <Link href={`/services/${service.slug}`}>{service.name}</Link>
        </h3>
        {className.includes('is-lead') && <p className="c3-tile-sum">{service.summary}</p>}
        <p className="c3-tile-relief">{service.relief}</p>
        <span className="c3-tile-more c3-mono" aria-hidden="true">
          Explore the system <Arrow />
        </span>
      </Spotlight>
    </Rise>
  )
}

/** The systems we build as a bento grid (after the bento blocks on 21st.dev): the custom build leads, web closes. */
export function ServicesBento() {
  const lead = AI_SERVICE_DETAILS.find((service) => service.slug === 'applied-ai-engineering') ?? AI_SERVICE_DETAILS[0]
  const rest = AI_SERVICE_DETAILS.filter((service) => service !== lead)
  return (
    <section id="services" className="c3-section" aria-labelledby="services-title">
      <div className="c3-wrap">
        <div className="c3-head-row">
          <Head
            index="03"
            kicker="What we build"
            title={
              <span id="services-title">
                {NUMBER_WORDS[SERVICE_DETAILS.length] ?? SERVICE_DETAILS.length} disciplines. <em>One engineering team.</em>
              </span>
            }
          >
            Each one takes a kind of repetitive work off your team&rsquo;s desk. Custom systems, not templates or
            white-labeled tools, built around your processes, data and goals.
          </Head>
          <Rise index={1} className="c3-head-links">
            <Link href="/services" className="c3-ghost c3-mono">
              All {SERVICE_DETAILS.length} disciplines <Arrow />
            </Link>
          </Rise>
        </div>

        <ul className="c3-bento">
          <Tile service={lead} className="is-lead" index={0} />
          {rest.map((service, i) => (
            <Tile key={service.slug} service={service} index={i + 1} />
          ))}
          <Rise as="li" className="is-web" index={2}>
            <Spotlight className="c3-tile">
              <p className="c3-case-tag c3-mono">Web engineering</p>
              <h3>
                <Link href="/services">The product around the model</Link>
              </h3>
              <ul className="c3-tile-list">
                {WEB_SERVICE_DETAILS.map((service) => (
                  <li key={service.slug}>
                    <span>{service.name}</span>
                    <span className="c3-mono">{service.kicker}</span>
                  </li>
                ))}
              </ul>
            </Spotlight>
          </Rise>
        </ul>
      </div>
    </section>
  )
}

/** Who GenosAI is, straight after the opening: one large figure, a paragraph and four facts. */
export function AboutBand() {
  const facts = [
    { value: FACT_TEXT.clients, label: 'clients' },
    { value: FACT_TEXT.countries, label: 'countries served from India' },
    { value: String(FACTS.foundedYear), label: 'founded, and founder-led' },
    { value: FACT_TEXT.deliveryShort, label: 'typical delivery' },
  ]
  return (
    <section id="about" className="c3-section c3-section--line" aria-labelledby="about-title">
      <div className="c3-wrap">
        <div className="c3-head-row">
          <Head
            index="01"
            kicker="Who we are"
            title={
              <span id="about-title">
                An engineering team for the work <em>that slows yours down.</em>
              </span>
            }
          >
            GenosAI is an applied AI engineering firm. We work with businesses of every kind: we find the part of the
            operation that is holding the team back, and engineer a system to carry it.
          </Head>
          <Rise index={1}>
            <Link href="/about" className="c3-ghost c3-mono">
              About GenosAI <Arrow />
            </Link>
          </Rise>
        </div>
        <Rise className="c3-bold">
          <p className="c3-bold-fig">
            <NumberTicker value={FACTS.projects} suffix="+" />
          </p>
          <p className="c3-bold-text">
            <strong>projects shipped</strong> We are not here to replace your people. We take the repetitive work off
            their desks, keep a person in control of every system, and give the hours back to the work that needs them.
          </p>
        </Rise>
        <dl className="c3-bold-row">
          {facts.map((item, i) => (
            <Rise key={item.label} index={i}>
              <dt>{item.value}</dt>
              <dd className="c3-mono">{item.label}</dd>
            </Rise>
          ))}
        </dl>
      </div>
    </section>
  )
}

/** Who we work with: each industry with the repetitive work a team there hands us. */
export function Industries() {
  return (
    <section id="industries" className="c3-section c3-section--line" aria-labelledby="industries-title">
      <div className="c3-wrap">
        <Head
          index="02"
          kicker="Who we work with"
          title={
            <span id="industries-title">
              Whatever you sell, <em>the heavy part still lands on your team.</em>
            </span>
          }
        >
          We do not work with one kind of company. This is the work teams hand us, by industry: the part
          their existing software leaves to people.
        </Head>
        <ul className="c3-fit">
          {INDUSTRY_WORK.map((industry, i) => (
            <Rise as="li" key={industry.name} index={i % 4}>
              <h3>{industry.name}</h3>
              <p>{industry.work}</p>
            </Rise>
          ))}
          <Rise as="li" className="is-ask" index={2}>
            <h3>Not on the list?</h3>
            <p>The question is the same in every business: where do your team&rsquo;s hours go?</p>
            <Link href="/strategy-call" className="c3-mono">
              Tell us on a free discovery call <Arrow />
            </Link>
          </Rise>
        </ul>
      </div>
    </section>
  )
}

/** How every system treats the people around it: a person in the loop, and time back for the team. */
export function Principles() {
  return (
    <section id="people" className="c3-section c3-section--line" aria-labelledby="people-title">
      <div className="c3-wrap">
        <Head
          index="04"
          kicker="How it runs"
          title={
            <span id="people-title">
              The system does the legwork. <em>Your people make the calls.</em>
            </span>
          }
        >
          Every system we build keeps a person in the loop. The aim is a team with its hours back, not a smaller team.
        </Head>
        <ul className="c3-why c3-why--four">
          {PRINCIPLES.map((principle, i) => (
            <Rise as="li" key={principle.title} index={i}>
              <p className="c3-mono c3-why-num">{principle.tag}</p>
              <h3>{principle.title}</h3>
              <p>{principle.text}</p>
            </Rise>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Every other part of the site, each with one figure: the home page is the way in, not the whole site. */
export function Explore({ caseCount, postCount }: { caseCount: number; postCount: number }) {
  const tools = TECH_GROUPS.reduce((sum, group) => sum + group.tools.length, 0)
  const pages = [
    { href: '/services', title: 'Services', figure: String(SERVICE_DETAILS.length), label: 'disciplines, with what each takes off your team' },
    { href: '/case-studies', title: 'Case studies', figure: String(caseCount), label: 'larger builds written up in full, as examples' },
    { href: '/process', title: 'Process', figure: String(ENGAGEMENT_STEPS.length), label: 'steps, with a fixed quote before any code' },
    { href: '/pricing', title: 'Pricing', figure: '1', label: 'fixed quote before any work starts; every scope listed' },
    { href: '/technology', title: 'Technology', figure: String(tools), label: 'tools across models, automation and infrastructure' },
    { href: '/about', title: 'About', figure: FACT_TEXT.countries, label: 'countries served from India, and who we are' },
    { href: '/faq', title: 'FAQ', figure: String(LANDING_FAQS.length), label: 'questions buyers ask, answered plainly' },
    { href: '/blog', title: 'Blog', figure: String(postCount), label: 'articles from production builds' },
  ]
  return (
    <section id="explore" className="c3-section c3-section--line" aria-labelledby="explore-title">
      {/* The old one-page site had #faq on the home page; links to it now land on this index */}
      <span id="faq" className="c3-anchor" />
      <div className="c3-wrap">
        <Head
          index="07"
          kicker="The whole site"
          title={
            <span id="explore-title">
              Go deeper. <em>Every page, one click away.</em>
            </span>
          }
        />
        <ul className="c3-explore">
          {pages.map((page, i) => (
            <Rise as="li" key={page.href} index={i % 4}>
              <Link href={page.href} className="c3-explore-link">
                <span className="c3-explore-top c3-mono">
                  {page.title} <Arrow />
                </span>
                <b>{page.figure}</b>
                <span>{page.label}</span>
              </Link>
            </Rise>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Four steps, each with the number that defines it. */
export function Engagement() {
  return (
    <section id="process" className="c3-section c3-section--line" aria-labelledby="process-title">
      <div className="c3-wrap">
        <div className="c3-head-row">
          <Head
            index="05"
            kicker="How we work"
            title={
              <span id="process-title">
                Four steps. <em>A fixed quote before the first line of code.</em>
              </span>
            }
          />
          <Rise index={1}>
            <Link href="/process" className="c3-ghost c3-mono">
              The process, step by step <Arrow />
            </Link>
          </Rise>
        </div>
        <ol className="c3-steps4">
          {ENGAGEMENT_STEPS.map((step, i) => (
            <Rise as="li" key={step.title} index={i}>
              <p className="c3-step4-num c3-mono">0{i + 1}</p>
              <p className="c3-step4-figure">
                {step.figure} <span className="c3-mono">{step.label}</span>
              </p>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Rise>
          ))}
        </ol>
      </div>
    </section>
  )
}

const TOOLS = [
  ['OpenAI', 'openai'],
  ['Anthropic', 'anthropic'],
  ['Google Gemini', 'googlegemini'],
  ['Meta', 'meta'],
  ['Mistral', 'mistralai'],
  ['Nvidia', 'nvidia'],
  ['Python', 'python'],
  ['Docker', 'docker'],
  ['AWS', 'aws'],
  ['Supabase', 'supabase'],
  ['n8n', 'n8n'],
  ['Node.js', 'nodedotjs'],
  ['Next.js', 'nextdotjs'],
  ['React', 'react'],
  ['Vercel', 'vercel'],
  ['GitHub', 'github'],
]

/** The models and tools we build on, as one slow row. */
export function Stack() {
  return (
    <section className="c3-stack" aria-label="Technology we build with">
      <p className="c3-mono">Built on</p>
      <div className="c3-marquee">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1}>
            {TOOLS.map(([name, file]) => (
              <li key={name}>
                <Image src={`/images/icons/${file}.svg`} alt="" width={22} height={22} unoptimized />
                {name}
              </li>
            ))}
          </ul>
        ))}
      </div>
      <p className="c3-mono c3-stack-note">Typical delivery {FACT_TEXT.delivery}</p>
    </section>
  )
}
