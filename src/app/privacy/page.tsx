import type { Metadata } from 'next'
import { LegalPage } from '@/components/LegalPage'
import { CONTACT_EMAIL, LEGAL_NAME, REGISTERED_IN, SITE_URL } from '@/lib/site-facts'

// DRAFT for review before publishing: have someone qualified check it against the laws that apply to GenosAI and its clients.

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How GenosAI collects, uses and protects the information you share through this website.',
  alternates: { canonical: `${SITE_URL}/privacy` },
}

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="27 December 2026">
      <section>
        <h2>Who we are</h2>
        <p>
          This website is run by GenosAI (legal name {LEGAL_NAME}, registered in {REGISTERED_IN}),
          referred to here as &ldquo;GenosAI&rdquo;, &ldquo;we&rdquo; or &ldquo;us&rdquo;. If you have any question
          about this policy or your information, email us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </section>

      <section>
        <h2>What we collect</h2>
        <ul>
          <li>
            <strong className="text-white">Discovery call form.</strong> Your name, email address, and, if you add them,
            your phone number, company name and the message you write.
          </li>
          <li>
            <strong className="text-white">Emails and chats.</strong> Anything you send us by email, or on WhatsApp
            after you click one of our WhatsApp buttons.
          </li>
          <li>
            <strong className="text-white">Technical data.</strong> Like most websites, our hosting and network
            providers process your IP address, browser type and the pages you request, to deliver the site and keep it
            secure. We measure visits with Cloudflare Web Analytics, which counts page views without cookies.
          </li>
        </ul>
        <p className="mt-3">
          The site itself does not set advertising or tracking cookies. Our network provider may set strictly necessary
          security cookies.
        </p>
      </section>

      <section>
        <h2>How we use it</h2>
        <ul>
          <li>To reply to your request, understand your needs and prepare a proposal or quote.</li>
          <li>To run, secure and improve this website.</li>
          <li>To meet our legal and accounting obligations if you become a client.</li>
        </ul>
        <p className="mt-3">We do not sell your information, and we do not use it for advertising.</p>
      </section>

      <section>
        <h2>Who we share it with</h2>
        <p>Only the service providers we need to run the site and reply to you:</p>
        <ul className="mt-3">
          <li>Resend, which delivers the discovery call form to our inbox by email.</li>
          <li>Vercel, which hosts the website.</li>
          <li>Cloudflare, which delivers and protects the website and provides visit statistics.</li>
          <li>Fontshare (Indian Type Foundry), which serves one of the fonts the site uses.</li>
          <li>Framer, whose content network serves two decorative images on the home page.</li>
          <li>WhatsApp (Meta), only if you choose to chat with us there; WhatsApp&rsquo;s own privacy policy applies.</li>
        </ul>
        <p className="mt-3">
          These providers may process data outside your country. We rely on their contractual and legal safeguards for
          those transfers.
        </p>
      </section>

      <section>
        <h2>How long we keep it</h2>
        <p>
          We keep your details only as long as we need them to respond to you and to keep normal business records. If
          you become a client, we keep project records for as long as the law requires. You can ask us to delete your
          information at any time.
        </p>
      </section>

      <section>
        <h2>Your rights</h2>
        <p>
          Depending on where you live, you can ask to see the information we hold about you, correct it, delete it,
          or object to how we use it. Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we will reply
          within 30 days. You can also complain to your local data protection authority.
        </p>
      </section>

      <section>
        <h2>Children</h2>
        <p>This website is for businesses and is not aimed at children under 16.</p>
      </section>

      <section>
        <h2>Changes to this policy</h2>
        <p>When we change this policy, we update this page and the date at the top.</p>
      </section>
    </LegalPage>
  )
}
