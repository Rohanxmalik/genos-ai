import type { ServiceDetail } from './types'

export const service: ServiceDetail = {
  slug: 'process-orchestration',
  formerSlug: 'workflow-automation',
  group: 'ai',
  name: 'Autonomous Process Orchestration',
  navLabel: 'Process Orchestration',
  kicker: 'Event-driven pipelines · CRM · ERP · accounting',
  headline: 'One event-driven pipeline for your operations, often replacing 3–5 separate tools.',
  summary:
    'Event-driven pipelines that connect your CRM, ERP, spreadsheets and internal tools into one system, keep every record in step and give your team real-time operational visibility, with error handling and alerting built in.',
  relief: 'Runs orders, stock, invoices and updates across your tools as one system, so nothing waits on a hand-off.',
  keeps: 'Approvals and exceptions. If a step fails, your team is told at once and the log shows why.',
  metaTitle: 'Autonomous Process Orchestration',
  metaDescription:
    'GenosAI engineers event-driven pipelines across your CRM, ERP and internal tools, with error handling and alerting built in. A fixed quote before any work starts; live in 1–2 months.',
  timeline: '1–2 months',
  stats: [
    { value: '$2,400', label: 'a month saved by one logistics client that replaced 4 tools with one pipeline' },
    { value: '3–5', label: 'SaaS tools a single custom pipeline frequently replaces' },
    { value: '1–2 months', label: 'to go live, depending on how many tools the pipeline connects' },
  ],
  builds: [
    {
      title: 'CRM data pipelines',
      text: 'Syncs leads, contacts and deals between your CRM, spreadsheets and other tools automatically, so every team works from the same record.',
    },
    {
      title: 'Client onboarding flows',
      text: 'The moment a new client signs up, the pipeline sends welcome emails, creates accounts, assigns tasks and notifies the team.',
    },
    {
      title: 'Invoicing and billing',
      text: 'When a deal closes, generates the invoice, sends payment reminders and updates your accounting software in the same run.',
    },
    {
      title: 'Reporting pipelines',
      text: 'Pulls data from multiple sources, transforms it and delivers daily or weekly reports to Slack or email with no manual work.',
    },
    {
      title: 'Stack consolidation',
      text: 'Replaces a stack of disconnected SaaS tools with one custom pipeline that costs less to run and gives you more control.',
    },
  ],
  fit: [
    'Systems that each work, but do not work together',
    '3+ disconnected SaaS tools that do not talk to each other',
    'Orders, invoices or approvals waiting on a hand-off between teams',
    'Real-time operational visibility wanted without manual reporting',
    'Logistics, e-commerce, SaaS, finance or other operations-heavy industries',
  ],
  tiers: [
    { name: 'Simple integration', detail: '2–3 tools, basic trigger-action flow' },
    { name: 'Multi-tool pipeline', detail: '4–6 tools, conditional logic, error handling' },
    { name: 'End-to-end orchestration', detail: 'End-to-end pipeline, custom logic, monitoring dashboard' },
  ],
  stack: ['n8n', 'Make', 'Zapier', 'HubSpot', 'Salesforce', 'Airtable', 'Google Sheets', 'Slack', 'QuickBooks', 'Xero', 'Shopify', 'Stripe'],
  faqs: [
    {
      question: 'What does process orchestration cost?',
      answer:
        'It depends on scope: a simple integration across two or three tools, a multi-tool pipeline with conditional logic and error handling, or end-to-end orchestration with a monitoring dashboard. You get a ballpark figure on the free discovery call and a fixed quote before any work starts. After launch, the retainer is about 10% of the build price a month.',
    },
    {
      question: 'Which tools can you connect?',
      answer:
        'Virtually any tool with an API. Common connections: HubSpot, Salesforce, Pipedrive, Airtable, Notion, Google Sheets, Slack, Gmail, QuickBooks, Xero, Shopify, WooCommerce, Stripe, Typeform and Calendly. We build on Make, n8n and Zapier, and choose the platform that fits your stack.',
    },
    {
      question: 'How long does a build take?',
      answer:
        '1–2 months. A pipeline across two or three tools takes about a month. A multi-system pipeline with custom error handling, data transformation and conditional logic takes closer to two. Every project starts with a 1–2 week audit of the process as your team runs it today.',
    },
    {
      question: 'Can a pipeline replace our current SaaS subscriptions?',
      answer:
        'Often, yes. We frequently replace stacks of 3–5 SaaS tools with a single custom-built pipeline. One logistics client saved $2,400 a month by replacing 4 tools with one. You get more control and customization at a fraction of the recurring cost.',
    },
    {
      question: 'What happens if a pipeline fails after launch?',
      answer:
        'Error handling and alerting are built in. If a step fails, you are notified immediately and the log shows exactly what happened. After launch, maintenance is a monthly retainer of about 10% of the build price; most of our pipelines run for months without issues after launch.',
    },
  ],
  proof: 'whatsapp-field-operations',
}
