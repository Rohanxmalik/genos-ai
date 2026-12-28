// Copy the home page shares with the rest of the site: who we work with, how a system treats the
// people around it, the questions buyers ask, what the problems cost and how an engagement runs.
// Figures are the site's own facts (site-facts.ts) or a named outside source. Case-study numbers
// stay on the case-study pages; here a case study is at most a one-line example.

import { AI_SERVICES, COUNTRIES_SHORT, FACTS, FACT_TEXT, PROOF_LINE, RESULTS, RESULTS_SENTENCE } from '@/lib/site-facts'

const custom = AI_SERVICES.find((s) => s.slug === 'applied-ai-engineering')!

/** The technology we build on: the one list the home page, the About page, the FAQ and the mirrors all read. */
export const TECH_GROUPS = [
  {
    title: 'AI models and intelligence',
    short: 'AI models',
    text: 'Each project uses the model best suited to its requirements, for accuracy, speed and reliability.',
    tools: ['OpenAI GPT-4o', 'Anthropic Claude', 'Google Gemini', 'Meta LLaMA', 'Mistral', 'DeepSeek', 'ElevenLabs', 'Whisper'],
  },
  {
    title: 'Automation and integration',
    short: 'Automation and speech',
    text: 'Pipelines that carry multi-step processes, data transformations and real-time triggers without manual intervention.',
    tools: ['LangChain', 'LangGraph', 'CrewAI', 'n8n', 'Make', 'Zapier', 'Twilio', 'Vapi', 'Retell AI', 'Bland AI'],
  },
  {
    title: 'Development and infrastructure',
    short: 'Development and infrastructure',
    text: 'Modern frameworks and cloud infrastructure chosen for performance, security and scale under real-world conditions.',
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Python', 'FastAPI', 'PostgreSQL', 'Supabase', 'Vercel', 'AWS', 'Docker', 'GitHub Actions'],
  },
]

/**
 * The industries we serve, each with the repetitive work we take off a team there. The work is
 * what a visitor recognises: a clothing brand does not think of itself as an "AI use case".
 */
export const INDUSTRY_WORK = [
  { name: 'Retail and e-commerce', work: 'Order and return queries, stock counts across channels, product listings and supplier follow-ups.' },
  { name: 'SaaS', work: 'Trial follow-ups, support tickets, customer onboarding and usage reports.' },
  { name: 'Real estate', work: 'Enquiry replies, viewing schedules, document collection and follow-ups on every lead.' },
  { name: 'Logistics', work: 'Shipment updates, dispatch documents, stock reconciliation and carrier emails.' },
  { name: 'Healthcare', work: 'Appointment booking, reminders, intake forms and patient follow-ups.' },
  { name: 'Financial services', work: 'Document review, reconciliations, client onboarding and recurring reports.' },
  { name: 'Professional services', work: 'Proposals, time sheets, client updates and invoicing.' },
  { name: 'Manufacturing', work: 'Purchase orders, production reports, quality records and supplier follow-ups.' },
  { name: 'Education', work: 'Admissions enquiries, timetables, fee reminders and student questions.' },
  { name: 'B2B sales', work: 'Lead research, first replies, CRM updates and meeting scheduling.' },
]

/** Their names alone, for lists and sentences. */
export const INDUSTRIES = INDUSTRY_WORK.map((industry) => industry.name)

/** How every system we build treats the people around it. */
export const PRINCIPLES = [
  {
    tag: 'Human in the loop',
    title: 'A person approves what matters',
    text: 'Refunds, quotes, payments, anything that carries risk: the system prepares it, and someone on your team approves it.',
  },
  {
    tag: 'Checks at every step',
    title: 'It says when it is unsure',
    text: 'An answer the system is not confident in is flagged and sent to a person, not guessed.',
  },
  {
    tag: 'On the record',
    title: 'Everything is logged',
    text: 'Every action is recorded, so your team can see what the system did and why, and correct it.',
  },
  {
    tag: 'Built for your team',
    title: 'Time back, not jobs cut',
    text: 'We automate the repetitive part of a job, not the job. The hours go back to the work that needs your people.',
  },
]

const listFormat = new Intl.ListFormat('en', { style: 'long', type: 'conjunction' })
// "Real estate" → "real estate" inside a sentence; names like SaaS and B2B keep their capitals
const inSentence = (name: string) => (/^[A-Z][a-z]/.test(name) && !name.startsWith('SaaS') ? name[0].toLowerCase() + name.slice(1) : name)

export type LandingFaq = { question: string; answer: string }

// Shown on the home page and sent to search engines as FAQPage structured data, so the two can
// never disagree.
export const LANDING_FAQS: LandingFaq[] = [
  {
    question: 'What is GenosAI?',
    answer: `An applied AI engineering firm, founded in ${FACTS.foundedYear} and headquartered in India. We find the part of a business's operations that slows its team down and engineer an AI system to carry it, with people kept in control. We work with businesses in the ${COUNTRIES_SHORT}. Founder-led: ${PROOF_LINE}.`,
  },
  {
    question: 'We are not a tech company. Can you still help?',
    answer:
      "Yes. We work with businesses of every kind. A clothing brand loses hours to order queries, returns and stock counts; a clinic to bookings and reminders; a logistics firm to dispatch documents and stock reconciliation. We start with where your team's hours go, not with the technology.",
  },
  {
    question: 'Will this replace our staff?',
    answer:
      'No. We automate the repetitive part of a job, not the job. The aim is to give your team its hours back for the work that needs people: customers, decisions and growth.',
  },
  {
    question: 'Does a person stay in control?',
    answer:
      'Yes. Every system we build keeps a human in the loop. The system prepares the work and your team approves anything that carries risk. An answer it is unsure about is flagged for a person, and every action is logged.',
  },
  {
    question: 'What does a GenosAI system cost?',
    answer: `It depends on scope: the tools the system connects, the volume it handles and how much of the process it takes on. You get a ballpark figure on the free discovery call and a fixed quote before any work starts. After launch, the retainer is ${FACT_TEXT.retainer}. No hourly billing and no hidden fees.`,
  },
  {
    question: 'How long until it is live?',
    answer: `Most projects ship in ${FACT_TEXT.delivery}. Every project starts with a company audit of ${FACT_TEXT.audit}. A typical automation for a mid-sized company then takes about a month to build; a custom AI system takes ${custom.timeline}. You get the delivery date with the quote, before any work starts.`,
  },
  {
    question: 'How do you prove it works before we rely on it?',
    answer:
      'We build it against your real tools and test it on the awkward cases before it touches live work. It is deployed in stages, so nothing breaks, and anything it is unsure about goes to a person. Our case studies show how we test, including what did not work.',
  },
  {
    question: 'Will our team have to learn a new tool?',
    answer:
      'Usually not. We build where your team already works: your CRM, your inbox, your spreadsheets, WhatsApp. For one construction company we put the whole system inside the WhatsApp its crews already used, so nobody had to install anything.',
  },
  {
    question: 'What results should we expect?',
    answer: `GenosAI clients have seen ${RESULTS_SENTENCE}. One logistics client saved $2,400 a month by replacing 4 SaaS subscriptions with a single pipeline. On the discovery call we work out the number that matters for your problem before quoting.`,
  },
  {
    question: 'Can your systems place and answer phone calls?',
    answer:
      'Yes. Our real-time speech AI places 500+ outbound calls a day, qualifies leads on the call, books appointments and syncs every conversation to your CRM. Clients have seen 3x more meetings and 80% less manual effort.',
  },
  {
    question: 'Which technologies do you build on?',
    answer: `${TECH_GROUPS.map((group) => `${group.short}: ${listFormat.format(group.tools)}.`).join(' ')} We choose per project.`,
  },
  {
    question: 'How are you different from other AI agencies?',
    answer: `We start from your operations, not from a product to sell, and the people you talk to are the engineers who build your system. Every system keeps a person in control, is priced once, and is measured: clients have seen ${RESULTS.manualWork} and ${RESULTS.responseTime}.`,
  },
  {
    question: 'Which industries do you work with?',
    answer: `Startups, SMBs and enterprise teams, in any industry where repetitive work slows the team down. So far: ${listFormat.format(INDUSTRIES.map(inSentence))}. Where the problem needs it we build computer vision, language pipelines, recommendation engines and automated decision systems for that industry.`,
  },
  {
    question: 'Do you work across time zones?',
    answer: `Yes. We have delivered projects across ${FACT_TEXT.countries} countries. Async communication, structured updates and overlap windows keep every project moving without delays.`,
  },
  {
    question: 'What happens on the discovery call?',
    answer:
      'Not sure what you need yet? That is what the call is for. It is free and takes 30 minutes: we look at your current workflows and tools, find where the hours and the delays are, and give you a ballpark figure. A fixed quote follows before any work starts. We reply within 24 hours of your request, and there is no commitment.',
  },
  {
    question: 'What happens after the discovery call?',
    answer: `You get a fixed quote. Once you approve it, we spend ${FACT_TEXT.audit} on a company audit: we talk to team members, managers and the heads of the department we are automating, and decide what to build and what not to build. Then we build. A typical automation for a mid-sized company takes about a month.`,
  },
  {
    question: 'Do we need to maintain the system after launch?',
    answer: `No. The systems run on their own after launch. On the retainer, ${FACT_TEXT.retainer}, we maintain and tune them and make the changes you ask for as you use them. ${FACT_TEXT.retainerRule}`,
  },
  {
    question: 'Is the monthly retainer optional?',
    answer: `It depends on your team. If you have your own technical team, the retainer is optional: the system runs on its own and your people can look after it. If you do not, the retainer is part of the engagement. It is ${FACT_TEXT.retainer}, and covers ${FACT_TEXT.retainerCovers}.`,
  },
]

/** Why clients pick us: the original site's five reasons and the About page's, each with one line that backs it. */
export const WHY = [
  {
    title: 'Fits the tools you already use',
    text: 'Conversational AI, speech and image processing, recommendation systems and automated decision engines, each wired into the CRM, helpdesk, ERP and email you already run.',
    proof: 'CRM · helpdesk · ERP · email · WhatsApp',
  },
  {
    title: 'One team, four disciplines',
    text: 'Engineers, data scientists, designers and AI specialists work one problem together. The people you talk to are the people who build your system.',
    proof: '1 team, first call to handoff',
  },
  {
    title: 'Handles messy real-world data',
    text: 'Forwarded emails, scanned documents, half-kept sheets. Our systems take imperfect data and flag anything uncertain for a person to check.',
    proof: 'Uncertain items go to a person',
  },
  {
    title: 'Built for production, not demos',
    text: 'Engineered for production workloads from day one, then monitored and tuned on real usage after launch.',
    proof: 'Tests run on every change',
  },
  {
    title: 'Holds up as you grow',
    text: 'Complex data, high usage and changing requirements. The system keeps giving answers your team can act on as the organisation scales.',
    proof: 'Monitored and tuned after launch',
  },
  {
    title: 'Fixed price, measured results',
    text: 'Price and timeline agreed upfront, with no hourly billing. We track time saved, revenue generated and leads qualified, not hours billed.',
    proof: `${RESULTS.responseTime} · ${RESULTS.manualWork}`,
  },
]

/** The lines drawn on the world map: from New Delhi out to the cities in each country we serve.
 *  (New Zealand is served too, but the map picture ends at 168°E, west of it, so it has no line.) */
export const ROUTES = [
  { start: { lat: 28.6139, lng: 77.209, label: 'New Delhi' }, end: { lat: 19.076, lng: 72.8777, label: 'Mumbai' } },
  { start: { lat: 19.076, lng: 72.8777, label: 'Mumbai' }, end: { lat: 12.9716, lng: 77.5946, label: 'Bengaluru' } },
  { start: { lat: 28.6139, lng: 77.209, label: 'New Delhi' }, end: { lat: 25.2048, lng: 55.2708, label: 'Dubai' } },
  { start: { lat: 25.2048, lng: 55.2708, label: 'Dubai' }, end: { lat: 24.4539, lng: 54.3773, label: 'Abu Dhabi' } },
  { start: { lat: 25.2048, lng: 55.2708, label: 'Dubai' }, end: { lat: 25.3463, lng: 55.4209, label: 'Sharjah' } },
  { start: { lat: 28.6139, lng: 77.209, label: 'New Delhi' }, end: { lat: 51.5074, lng: -0.1278, label: 'London' } },
  { start: { lat: 51.5074, lng: -0.1278, label: 'London' }, end: { lat: 53.4808, lng: -2.2426, label: 'Manchester' } },
  { start: { lat: 51.5074, lng: -0.1278, label: 'London' }, end: { lat: 52.4862, lng: -1.8904, label: 'Birmingham' } },
  { start: { lat: 28.6139, lng: 77.209, label: 'New Delhi' }, end: { lat: 40.7128, lng: -74.006, label: 'New York' } },
  { start: { lat: 40.7128, lng: -74.006, label: 'New York' }, end: { lat: 38.9072, lng: -77.0369, label: 'Washington D.C.' } },
  { start: { lat: 40.7128, lng: -74.006, label: 'New York' }, end: { lat: 34.0522, lng: -118.2437, label: 'Los Angeles' } },
  { start: { lat: 28.6139, lng: 77.209, label: 'New Delhi' }, end: { lat: -33.8688, lng: 151.2093, label: 'Sydney' } },
  { start: { lat: -33.8688, lng: 151.2093, label: 'Sydney' }, end: { lat: -37.8136, lng: 144.9631, label: 'Melbourne' } },
  { start: { lat: -33.8688, lng: 151.2093, label: 'Sydney' }, end: { lat: -35.2809, lng: 149.13, label: 'Canberra' } },
  { start: { lat: 28.6139, lng: 77.209, label: 'New Delhi' }, end: { lat: 29.3759, lng: 47.9774, label: 'Kuwait City' } },
  { start: { lat: 28.6139, lng: 77.209, label: 'New Delhi' }, end: { lat: 6.5244, lng: 3.3792, label: 'Lagos' } },
]

/** What slow operations cost before anything is built. Each figure with its outside source. */
export const PROBLEM_COSTS = [
  {
    figure: '28%',
    text: 'of the working week goes to managing email for the average knowledge worker, and nearly 20% more to looking for information.',
    source: 'McKinsey Global Institute, The social economy, 2012',
  },
  {
    figure: '42 h',
    text: 'average first response to a web lead among companies that replied at all. 23% never did.',
    source: 'Oldroyd, McElheran and Elkington, Harvard Business Review, 2011',
  },
  {
    figure: '65%',
    text: 'of 370,000 inventory records at one US retailer were inaccurate.',
    source: 'DeHoratius and Raman, Management Science, 2008 (one retailer)',
  },
  {
    figure: '35%',
    text: 'of a construction professional’s week, 14.1 of 40.5 hours, goes to non-productive work.',
    source: 'PlanGrid and FMI, Construction Disconnected, 2018',
  },
]

/** How an engagement runs, each step with the number that defines it. */
export const ENGAGEMENT_STEPS = [
  {
    figure: '30 min',
    label: 'discovery call',
    title: 'Discovery call and quote',
    text: 'A free 30-minute call. We learn where your team’s hours go and give you a ballpark figure on the call. A fixed quote follows, before any work starts.',
  },
  {
    figure: '1–2 wks',
    label: 'company audit',
    title: 'Company audit',
    text: 'We talk to the people who do the work: team members, managers and the heads of the department we are automating. Then we decide what to build, and what not to build.',
  },
  {
    figure: '1 month',
    label: 'typical build',
    title: 'Build and integrate',
    text: 'Built against your real tools, stress-tested on the edge cases, and deployed in stages, with your team checking each one. A typical automation for a mid-sized company takes about a month to build.',
  },
  {
    figure: `${FACTS.retainerPercent}%`,
    label: 'monthly retainer',
    title: 'Launch and optimize',
    text: `Live, monitored and tuned on real usage. After launch, a monthly retainer of ${FACT_TEXT.retainer} covers maintenance, optimization and the changes you ask for.`,
  },
]

/** Case study → the colour of its row and card. */
export const CASE_COLORS: Record<string, string> = {
  'whatsapp-field-operations': '#8f7dff',
  'ai-sales-engine-real-estate': '#ff6b9a',
  'ai-deal-sourcing-pipeline': '#2fd6b5',
  'ai-acquisition-due-diligence': '#ffb53d',
  'edge-ai-inventory-verification': '#5aa2ff',
  'academic-society-membership-platform': '#ff7a50',
}
