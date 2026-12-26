import type { ServiceDetail } from './types'

export const service: ServiceDetail = {
  slug: 'custom-dashboards',
  group: 'web',
  name: 'Decision Intelligence Dashboards',
  navLabel: 'Decision Dashboards',
  kicker: 'Live data feeds · role-based access · internal tools',
  headline: 'Live numbers for every team, with no report pulled by hand.',
  summary:
    'Dashboards and internal data tools built on your own databases and APIs, with live data feeds and role-based access, so each team sees current numbers without anyone pulling a report by hand.',
  relief: 'Puts current numbers from your databases and tools on one screen, so nobody pulls a report by hand.',
  keeps: 'The decisions. The dashboard shows what is happening; your team decides what to do about it.',
  metaTitle: 'Decision Intelligence Dashboards: Custom Analytics',
  metaDescription:
    'GenosAI engineers real-time analytics dashboards and internal data tools with role-based access and live data feeds. A fixed quote before any work starts; live in 1–3 months.',
  timeline: '1–3 months',
  stats: [
    { value: '1 month', label: 'to ship a single-view dashboard on static data' },
    { value: '2 months', label: 'to ship a multi-role dashboard on live data' },
    { value: '0', label: 'reports pulled by hand once the dashboard is live' },
  ],
  builds: [
    {
      title: 'Operations dashboards',
      text: 'Live KPI tracking, pipeline visibility and team performance metrics in one place, updated over WebSockets or server-sent events.',
    },
    {
      title: 'Sales and revenue dashboards',
      text: 'MRR, pipeline health, conversion rates and rep performance, synced from your CRM.',
    },
    {
      title: 'Customer health dashboards',
      text: 'Churn signals, product usage, NPS trends and support ticket volume in a single view.',
    },
    {
      title: 'Internal admin panels',
      text: 'CRUD interfaces, user management and workflow tooling for your operations and support teams.',
    },
    {
      title: 'Client reporting portals',
      text: 'White-labeled dashboards your clients log in to, each seeing only their own data in real time.',
    },
  ],
  fit: [
    'Reports still pulled by hand from spreadsheets or several tools',
    'Different teams must see different data without sharing everything',
    'Clients or stakeholders who need live data, not emailed CSVs',
    'Data in a database or API with no usable front end',
    'A SaaS product that needs an admin panel or analytics layer',
  ],
  tiers: [
    { name: 'Single-view dashboard', detail: 'One data source, static charts, no authentication required' },
    { name: 'Multi-role live dashboard', detail: 'Role-based access control, real-time data feeds, multiple views, filters' },
    { name: 'Full analytics platform', detail: 'Custom data pipelines, real-time feeds, export, multi-tenant' },
  ],
  stack: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase', 'Firebase', 'Google Sheets', 'REST', 'GraphQL', 'WebSockets', 'Stripe', 'HubSpot'],
  faqs: [
    {
      question: 'Which data sources can you connect to?',
      answer:
        'PostgreSQL, MySQL, MongoDB, Supabase, Firebase, Google Sheets, REST and GraphQL APIs, Stripe, HubSpot and most SaaS tools with an API. If your data is accessible, we can visualize it.',
    },
    {
      question: 'Can the dashboard update in real time?',
      answer:
        'Yes. Live data runs over WebSockets or server-sent events, and polling intervals are configurable. Real-time data is standard from the multi-role tier up.',
    },
    {
      question: 'Do you build authentication and user roles?',
      answer:
        'Yes. Role-based access control is included in the multi-role tier, so different users see different data. We integrate with your existing authentication (Google OAuth, SSO or magic link) or build it standalone.',
    },
    {
      question: 'How long does a dashboard take to build?',
      answer:
        'A single-view dashboard on static data ships in about a month. Multi-role dashboards with live data take about two. Analytics platforms with custom data pipelines take up to three.',
    },
    {
      question: 'What does a custom dashboard cost?',
      answer:
        'It depends on scope: a single-view dashboard on one data source, a multi-role dashboard on live data, or a full analytics platform with custom data pipelines. You get a ballpark figure on the free discovery call and a fixed quote before any work starts. After launch, the retainer is about 10% of the build price a month.',
    },
  ],
}
