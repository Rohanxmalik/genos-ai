import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage } from '@/components/LegalPage'
import { CONTACT_EMAIL, GOVERNING_LAW, LEGAL_NAME, REGISTERED_IN, SITE_URL } from '@/lib/site-facts'

// DRAFT for review before publishing: have someone qualified check it before it goes live.

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'The terms that apply when you use the GenosAI website.',
  alternates: { canonical: `${SITE_URL}/terms` },
}

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="27 December 2026">
      <section>
        <h2>About these terms</h2>
        <p>
          These terms apply to your use of genosai.tech, run by GenosAI (legal name {LEGAL_NAME},
          registered in {REGISTERED_IN}). By using the site you agree to them. Client projects are covered by a
          separate written agreement, which takes priority over these terms.
        </p>
      </section>

      <section>
        <h2>Information on this site</h2>
        <ul>
          <li>
            Prices and timelines on this site are typical ranges, not offers. A project starts only after we agree a
            written scope, price and timeline with you.
          </li>
          <li>
            Case studies describe real projects, most with client names withheld. Where a case study says that figures,
            conversations or screens are illustrative or synthetic, they are examples, not client data.
          </li>
          <li>
            Blog articles are general information, not professional advice for your situation.
          </li>
        </ul>
      </section>

      <section>
        <h2>Using the site</h2>
        <p>
          Please don&rsquo;t misuse the site: for example, don&rsquo;t try to break its security, overload it, or send
          spam through the contact form.
        </p>
      </section>

      <section>
        <h2>Content and trademarks</h2>
        <p>
          The text, design and code of this site belong to GenosAI or its licensors. Product names and logos of other
          companies, such as those in our technology stack, belong to their owners and are shown only to describe the
          tools we work with.
        </p>
      </section>

      <section>
        <h2>Links to other sites</h2>
        <p>
          The site links to services such as WhatsApp, LinkedIn and X. We are not responsible for their content or
          their privacy practices.
        </p>
      </section>

      <section>
        <h2>No warranty and limit of liability</h2>
        <p>
          We work to keep the site accurate and available, but we provide it &ldquo;as is&rdquo;, without warranties.
          To the extent the law allows, GenosAI is not liable for losses arising from your use of the site.
        </p>
      </section>

      <section>
        <h2>Governing law</h2>
        <p>These terms are governed by the laws of {GOVERNING_LAW}.</p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Questions about these terms: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. How we handle your
          information is explained in our <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </section>
    </LegalPage>
  )
}
