import type { Metadata } from 'next'
import { BookForm } from '@/components/site/BookForm'
import { FaqList } from '@/components/site/FaqList'
import { Block, Crumbs, Stats } from '@/components/site/Page'
import { LANDING_FAQS } from '@/lib/landing'
import { FACT_TEXT, PROOF_LINE, RESULTS, SITE_URL } from '@/lib/site-facts'

export const metadata: Metadata = {
  title: 'Book a Discovery Call',
  description:
    'Book a free 30-minute discovery call with GenosAI. We find where your team\'s hours go, rank your top 3 opportunities and give you a ballpark figure on the call. We reply within 24 hours.',
  alternates: { canonical: `${SITE_URL}/strategy-call` },
}

/** What the call covers, as the booking page's markdown mirror has always described it. */
const AGENDA = [
  { title: 'Workflow audit', text: 'Your current tools, processes and manual work, and the part of the operation that is holding your team back.' },
  { title: 'Top 3 opportunities', text: 'The three changes worth making, ranked by return and by effort to build.' },
  { title: 'Recommended approach', text: 'The system that fits your situation, and where a person on your team stays in the loop, in plain terms.' },
  { title: 'A ballpark figure', text: 'An approximate price before the call ends. The fixed quote follows, before any work starts. No hidden fees.' },
]

// the three questions people ask before booking: cost, the call itself, timing
const QUESTIONS = ['What does a GenosAI system cost?', 'What happens on the discovery call?', 'What happens after the discovery call?', 'How long until it is live?', 'Will this replace our staff?'].map(
  (question) => LANDING_FAQS.find((faq) => faq.question === question)!,
)

export default function StrategyCallPage() {
  return (
    <main className="c3-page">
      <div className="c3-wrap">
        <div className="c3-book">
          <header className="c3-pagehead">
            <Crumbs items={[{ label: 'Discovery call' }]} />
            <p className="c3-kicker c3-mono">Free · 30 minutes · no commitment</p>
            <h1 className="c3-h1p">
              Tell us where the hours go. <em>We reply within 24 hours.</em>
            </h1>
            <p className="c3-lede">
              Thirty minutes with the engineers who would build it. You leave with your top three opportunities ranked
              and a ballpark figure, whether or not you work with us. A fixed quote follows before any work starts.
            </p>
            <ul className="c3-book-points">
              <li>
                <strong>24 h</strong>
                <span>to our reply</span>
              </li>
              <li>
                <strong>30 min</strong>
                <span>on the call</span>
              </li>
              <li>
                <strong>1</strong>
                <span>fixed quote before any work starts</span>
              </li>
            </ul>
            <p className="c3-mono c3-book-proof">{PROOF_LINE}</p>
          </header>

          <div className="c3-form-card">
            <BookForm withPhone />
          </div>
        </div>

        <Block title="What the 30 minutes cover." intro="Four things, in this order.">
          <ol className="c3-builds">
            {AGENDA.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </Block>

        <Block title="What clients have seen." intro={`Typical delivery is ${FACT_TEXT.delivery}.`}>
          <Stats
            items={[RESULTS.responseTime, RESULTS.manualWork, RESULTS.conversions].map((result) => {
              const [value, ...rest] = result.split(' ')
              return { value, label: rest.join(' ') }
            })}
          />
        </Block>

        <Block title="Before you book.">
          <FaqList items={QUESTIONS} name="call-faq" />
        </Block>
      </div>
    </main>
  )
}
