import { BookForm } from '@/components/site/BookForm'
import { FACT_TEXT, PROOF_LINE } from '@/lib/site-facts'
import { Rise } from './Rise'

/** The home page's last step: ask for the call without leaving the page. */
export function BookCall() {
  return (
    <section id="book" className="c3-section c3-section--line c3-book-section" aria-labelledby="book-title">
      {/* old links to #contact land on the form */}
      <span id="contact" className="c3-anchor" />
      <div className="c3-wrap c3-book">
        <Rise>
          <p className="c3-kicker c3-mono">
            <span>08</span> Your operation
          </p>
          <h2 className="c3-h2 c3-h2--xl" id="book-title">
            Tell us where the hours go. <em>We reply within 24 hours.</em>
          </h2>
          <ul className="c3-book-points">
            <li>
              <strong>Free</strong>
              <span>discovery call, no commitment</span>
            </li>
            <li>
              <strong>1</strong>
              <span>fixed quote before any work starts</span>
            </li>
            <li>
              <strong>{FACT_TEXT.deliveryShort}</strong>
              <span>typical delivery</span>
            </li>
          </ul>
          <p className="c3-mono c3-book-proof">{PROOF_LINE}</p>
        </Rise>

        <Rise className="c3-form-card" index={1}>
          <BookForm withPhone />
        </Rise>
      </div>
    </section>
  )
}
