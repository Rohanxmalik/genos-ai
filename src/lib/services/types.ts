// One service page, as data. The page template (src/app/services/[slug]) and everything else that
// lists services (footer, sitemap, structured data, llms.txt, markdown mirrors) read from this.

export type ServiceDetail = {
  /** URL slug: /services/<slug> */
  slug: string
  /** The page's previous URL slug, if it was renamed. Old links are redirected. */
  formerSlug?: string
  group: 'ai' | 'web'
  /** The system's name in engineering terms, e.g. "Real-time speech AI" */
  name: string
  /** Two or three words for menus and the footer */
  navLabel: string
  /** Small line above the title: what it is made of, e.g. "Speech pipelines · telephony · CRM" */
  kicker: string
  /** The page's h1: the outcome, led by a number where a true one exists (never a price) */
  headline: string
  /** One or two sentences: what we build and what it changes. Used on cards and in search data. */
  summary: string
  /** What it takes off your team's desk, in one plain sentence */
  relief: string
  /** What stays with your people: the human in the loop */
  keeps: string
  metaTitle: string
  metaDescription: string
  /** Published delivery time, unchanged from the previous page */
  timeline: string
  /** Exactly three figures about the service itself, as the previous page gave them. Case-study
   *  numbers stay on the case-study pages. */
  stats: { value: string; label: string }[]
  /** Five things we build under this heading */
  builds: { title: string; text: string }[]
  /** Five signs this is the right fit */
  fit: string[]
  /** Three typical scopes, smallest to largest. No prices: those are quoted on the discovery call. */
  tiers: { name: string; detail: string }[]
  /** Technologies the previous page or a case study names for this service */
  stack: string[]
  /** Five questions. The cost answer explains how we price; it states no figure. */
  faqs: { question: string; answer: string }[]
  /** Slug of a published case study that works as an example of this service, if one does */
  proof?: string
}
