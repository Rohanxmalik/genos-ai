import type { ServiceDetail } from './types'

export const service: ServiceDetail = {
  slug: 'intent-scoring',
  formerSlug: 'ai-lead-qualification',
  group: 'ai',
  name: 'Predictive Lead Intelligence',
  navLabel: 'Lead Intelligence',
  kicker: 'Scoring models · real-time routing · CRM',
  headline: 'Every inbound lead scored and routed in seconds. 47x faster response.',
  summary:
    'Scoring models that rate every inbound lead against your ideal customer profile the moment it arrives, route high-intent prospects to sales in real time and move the rest into nurture automatically.',
  relief: 'Reads every enquiry, scores it and routes it to the right person in seconds.',
  keeps: 'The conversation and the close. Your team sets the scoring rules and can overrule any score.',
  metaTitle: 'Predictive Lead Intelligence: Intent Scoring and Routing',
  metaDescription:
    'GenosAI builds intent scoring and routing: every inbound lead scored, qualified and routed to sales in seconds. A fixed quote before any work starts; live in 1–2 months.',
  timeline: '1–2 months',
  stats: [
    { value: '47x', label: 'faster response times for our clients' },
    { value: '35%', label: 'higher conversion rates for our clients' },
    { value: '90%', label: "of one client's sales time now spent on pre-qualified, high-intent prospects" },
  ],
  builds: [
    {
      title: 'Real-time lead scoring',
      text: 'A scoring model rates every inbound lead the moment it arrives, on company size, role, intent signals and your ideal customer profile criteria.',
    },
    {
      title: 'Conversational qualification',
      text: 'Conversational AI engages an inbound lead the moment they reach your site, asks your qualification questions and routes them on the answers.',
    },
    {
      title: 'Real-time sales routing',
      text: 'Pushes a high-intent lead to your sales team by Slack, email or CRM task the moment it qualifies, while the prospect is still on your site.',
    },
    {
      title: 'Disqualification flows',
      text: 'Routes unqualified leads to self-service resources automatically, so sales time is not spent on poor-fit prospects.',
    },
    {
      title: 'Lead enrichment',
      text: 'Adds company data, LinkedIn profiles and intent signals to each lead record before it reaches your sales team.',
    },
  ],
  fit: [
    'Inbound leads that are not being answered fast enough',
    'Sales reps losing time to unqualified calls',
    'Leads that need qualifying 24/7, nights and weekends included',
    'A qualification process that should not depend on individual reps',
    'SaaS, consulting, real estate or any high-volume inbound business',
  ],
  tiers: [
    { name: 'Scoring and routing setup', detail: 'Form-based scoring, CRM routing, sales alerts' },
    { name: 'Conversational qualification system', detail: 'AI chat qualification, dynamic scoring, instant routing' },
    { name: 'Full pipeline intelligence', detail: 'Enrichment, multi-channel scoring, analytics, CRM sync' },
  ],
  stack: ['OpenAI', 'HubSpot', 'Salesforce', 'Pipedrive', 'Slack'],
  faqs: [
    {
      question: 'What does intent scoring and routing cost?',
      answer:
        'It depends on scope: a scoring and routing setup, a conversational qualification system, or full pipeline intelligence with enrichment and analytics. You get a ballpark figure on the free discovery call and a fixed quote before any work starts. After launch, the retainer is about 10% of the build price a month.',
    },
    {
      question: 'How does it work?',
      answer:
        'The system intercepts an inbound lead the moment a form is submitted or a chat starts. It asks qualification questions in real time, scores the lead against your ideal customer profile, then routes it to a sales rep or adds it to the right nurture sequence, all within seconds of first contact.',
    },
    {
      question: 'Does it integrate with our existing CRM?',
      answer:
        'Yes. It integrates with HubSpot, Salesforce, Pipedrive and virtually any CRM via API. Lead scores, qualification answers and routing decisions sync automatically, so your sales team sees everything in one place.',
    },
    {
      question: 'How fast does it qualify a lead?',
      answer:
        'In seconds, 24/7, including nights and weekends, without waiting for a rep to be free.',
    },
    {
      question: 'What results should we expect?',
      answer:
        "Our clients see 47x faster response times, 35% higher conversion rates and far less sales time spent on unqualified calls. One client's sales team went from spending 60% of its time on unqualified leads to 90% of its time on pre-qualified, high-intent prospects.",
    },
  ],
  proof: 'ai-sales-engine-real-estate',
}
