import Link from 'next/link'
import { AI_SERVICES, FACT_TEXT } from '@/lib/site-facts'
import { Reveal } from './Reveal'

const service = (slug: string) => AI_SERVICES.find((s) => s.slug === slug)!

const TRIO = [
  {
    num: 'I',
    title: 'Answering',
    text: 'Chatbots and voice agents that reply to customers at any hour, trained on your own data.',
    service: service('conversational-ai'),
  },
  {
    num: 'II',
    title: 'Qualifying',
    text: 'Every enquiry scored and routed the moment it arrives, so your team only speaks to real buyers.',
    service: service('intent-scoring'),
  },
  {
    num: 'III',
    title: 'Filing',
    text: 'Your CRM, spreadsheets and invoices kept in step by workflows that never retype anything.',
    service: service('process-orchestration'),
  },
]

const PROOF = [
  { value: FACT_TEXT.projects, label: 'Projects delivered' },
  { value: FACT_TEXT.clients, label: 'Clients' },
  { value: FACT_TEXT.countries, label: 'Countries' },
  { value: FACT_TEXT.deliveryShort, label: 'Typical delivery' },
]

export function ConceptChapter() {
  return (
    <section className="cx-chapter" aria-labelledby="cx-chapter-one">
      <div className="cx-chapter-inner">
        <Reveal className="cx-chapter-mark cx-mono">
          <span className="cx-numeral">I</span>
          Chapter one · The hand-off
        </Reveal>

        <Reveal as="h2" className="cx-chapter-title" index={1}>
          <span id="cx-chapter-one">
            What leaves your desk <em>first.</em>
          </span>
        </Reveal>

        <Reveal as="p" className="cx-chapter-lead" index={2}>
          Every business still runs on letters. Today they are emails, WhatsApp messages, missed calls and invoices, and
          someone on your team answers each one by hand. We build the systems that take them over, starting with the
          three that cost you the most hours.
        </Reveal>

        <ol className="cx-trio">
          {TRIO.map((item, i) => (
            <Reveal as="li" key={item.num} index={i}>
              <span className="cx-trio-num">{item.num}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <div className="cx-trio-meta cx-mono">
                <span>Fixed quote first</span>
                <span>{item.service.timeline}</span>
              </div>
              <Link href={`/services/${item.service.slug}`} className="cx-mono">
                {item.service.name}
              </Link>
            </Reveal>
          ))}
        </ol>

        <dl className="cx-proof">
          {PROOF.map((item, i) => (
            <Reveal key={item.label} index={i}>
              <dt>{item.value}</dt>
              <dd className="cx-mono">{item.label}</dd>
            </Reveal>
          ))}
        </dl>

        <p className="cx-note cx-mono">Design concept · hero and first scroll only · the rest of the page comes next</p>
      </div>
    </section>
  )
}
