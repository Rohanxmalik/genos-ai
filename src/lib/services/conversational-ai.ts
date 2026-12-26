import type { ServiceDetail } from './types'

export const service: ServiceDetail = {
  slug: 'conversational-ai',
  formerSlug: 'ai-chatbot-development',
  group: 'ai',
  name: 'Conversational Intelligence',
  navLabel: 'Conversational Intelligence',
  kicker: 'Retrieval-augmented generation · tool calling · CRM',
  headline: 'The routine 70% of customer conversations, resolved from your own data. Your team takes the ones that need a person.',
  summary:
    'Language-model systems grounded in your own business data through retrieval, with tool calling into your CRM and calendar. They answer customers, qualify inbound leads, book meetings and escalate complex issues to your team.',
  relief: 'Answers the routine questions on chat, email and WhatsApp, from your own policies, catalogue and order data.',
  keeps: 'Escalations, exceptions and anything it is unsure about, handed over with the whole conversation.',
  metaTitle: 'Conversational Intelligence: Conversational AI Systems',
  metaDescription:
    'GenosAI engineers conversational AI on your business data: support, lead qualification and booking, wired into your CRM. A fixed quote before any work starts; live in 1–2 months.',
  timeline: '1–2 months',
  stats: [
    { value: '70%', label: 'of customer queries handled without human intervention, typical for our clients' },
    { value: '200 → 60', label: "support tickets a day for one client's team after deployment" },
    { value: '1–2 months', label: 'to go live, depending on integrations and languages' },
  ],
  builds: [
    {
      title: 'Customer support resolution',
      text: 'Answers common questions from your own knowledge base and takes the first pass on complaints, then hands anything complex to a person on your team.',
    },
    {
      title: 'Inbound lead qualification',
      text: 'Asks your custom qualifying questions in conversation, scores each lead and pushes qualified contacts to your CRM.',
    },
    {
      title: 'Calendar booking',
      text: 'Connects to your calendar through tool calling, checks availability and books the meeting inside the conversation, with no back and forth over dates.',
    },
    {
      title: 'Internal knowledge retrieval',
      text: 'Retrieval-augmented generation over your internal docs, SOPs and knowledge base, so your team gets answers without searching for them.',
    },
    {
      title: 'E-commerce assistance, 24/7',
      text: 'Handles order status, returns, product recommendations and checkout support at any hour.',
    },
  ],
  fit: [
    '50+ repetitive customer queries a week',
    'A sales team spending time on unqualified leads',
    'Customers who expect an answer at any hour, and a team that works office hours',
    'A CRM where leads should be added and tracked automatically',
    'SaaS, e-commerce, real estate, healthcare or professional services',
  ],
  tiers: [
    { name: 'FAQ and support assistant', detail: 'Static knowledge base, basic routing, website embed' },
    { name: 'Lead qualification system', detail: 'Custom questions, lead scoring, CRM integration' },
    { name: 'Full custom conversational system', detail: 'Multiple integrations, custom training data, advanced reasoning' },
  ],
  stack: ['OpenAI', 'Anthropic Claude', 'Google Gemini', 'LangChain', 'LangGraph', 'WhatsApp', 'HubSpot', 'Salesforce', 'Pipedrive', 'Slack'],
  faqs: [
    {
      question: 'What does a conversational AI system cost?',
      answer:
        'It depends on scope: a support assistant on a fixed knowledge base, a lead qualification system wired into your CRM, or a fully custom build with several integrations and your own training data. You get a ballpark figure on the free discovery call and a fixed quote before any work starts. After launch, the retainer is about 10% of the build price a month.',
    },
    {
      question: 'How long does a build take?',
      answer:
        '1–2 months, depending on complexity. A focused support system on one channel takes about a month. A fully custom build with CRM integrations, multi-language support and custom training data takes closer to two. Every project starts with a 1–2 week audit of how your team handles queries today.',
    },
    {
      question: 'Which AI models do you build on?',
      answer:
        'OpenAI GPT-4o, Anthropic Claude, Google Gemini and other leading models. We choose the right model for your use case, not the most expensive one, and use LangChain and LangGraph for complex multi-step reasoning.',
    },
    {
      question: 'Can it connect to our existing CRM and tools?',
      answer:
        'Yes. We integrate with HubSpot, Salesforce, Pipedrive, Notion, Airtable, Slack and most other business tools via API. The system reads from and writes to your CRM in real time.',
    },
    {
      question: 'What results should we expect?',
      answer:
        "Our clients typically see 70% of customer queries handled without human intervention, 47x faster response times and 35% higher conversion rates on lead capture forms. One client's support team went from handling 200 tickets a day to 60 after deployment.",
    },
  ],
  proof: 'ai-sales-engine-real-estate',
}
