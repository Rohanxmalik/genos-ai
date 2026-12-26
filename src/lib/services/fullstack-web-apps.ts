import type { ServiceDetail } from './types'

export const service: ServiceDetail = {
  slug: 'fullstack-web-apps',
  group: 'web',
  name: 'Full-Stack Product Engineering',
  navLabel: 'Product Engineering',
  kicker: 'Authentication · APIs · PostgreSQL',
  headline: 'Production web platforms engineered end to end, with code you own from day one.',
  summary:
    'Production web applications built end to end, with authentication, APIs, databases and deployment included. From an MVP to a multi-tenant platform, and the repository and infrastructure credentials transfer to you at handoff.',
  relief: 'Replaces the spreadsheets and email threads a process has outgrown with one application your team works in.',
  keeps: 'The product and its direction. The repository and the infrastructure credentials are yours at handoff.',
  metaTitle: 'Full-Stack Product Engineering: Web Applications',
  metaDescription:
    'GenosAI engineers production web applications: MVPs, SaaS products and internal tools with authentication, APIs and deployment. A fixed quote before any work starts; live in 2–6 months.',
  timeline: '2–6 months',
  stats: [
    { value: '2–6 months', label: 'delivery time for a deployed application' },
    { value: '100%', label: 'of the source code and infrastructure credentials handed to you' },
    { value: '5', label: 'kinds of product built: MVPs, internal tools, API platforms, multi-tenant SaaS and marketplaces' },
  ],
  builds: [
    {
      title: 'SaaS MVPs',
      text: 'The core product loop with authentication, billing and onboarding: enough to validate the idea, acquire users and raise a round.',
    },
    {
      title: 'Internal tools and portals',
      text: 'Employee portals, vendor management systems and workflow tools that replace spreadsheets and improvised workarounds.',
    },
    {
      title: 'API-backed platforms',
      text: 'REST or GraphQL APIs with documented endpoints, rate limiting and webhook support.',
    },
    {
      title: 'Multi-tenant SaaS platforms',
      text: 'Organization-level isolation, team management, custom roles and usage-based billing at scale.',
    },
    {
      title: 'Marketplaces and directories',
      text: 'Two-sided platforms with listings, search, booking, payments and review systems.',
    },
  ],
  fit: [
    'A validated idea that needs an MVP without technical debt',
    'Manual processes that need a proper software layer',
    'An existing product that needs new features or a rebuild',
    'A technical co-founder equivalent, without the equity conversation',
    'Code you own and can hand to an in-house team',
  ],
  tiers: [
    { name: 'MVP or proof of concept', detail: 'Core features, basic authentication, deployment, documented handoff' },
    { name: 'Production web application', detail: 'Full authentication, payments, admin panel, CI/CD, monitoring' },
    { name: 'Enterprise platform', detail: 'Multi-tenant, advanced role-based access, custom integrations, SLA' },
  ],
  stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase', 'Vercel', 'Clerk', 'Stripe', 'Node.js', 'FastAPI', 'AWS', 'GCP'],
  faqs: [
    {
      question: 'What stack do you build on?',
      answer:
        'By default Next.js (App Router), TypeScript, PostgreSQL via Supabase, and Vercel for deployment. If you already have a stack, we work in it: Node and Express, Python and FastAPI, AWS or GCP.',
    },
    {
      question: 'Do you handle authentication and payments?',
      answer:
        'Yes. Authentication runs on Clerk or Supabase Auth (email, Google, SSO). Payments run on Stripe: subscriptions, one-time charges and usage-based billing. Full authentication and payments are included from the production tier up.',
    },
    {
      question: 'Can you build on an existing codebase?',
      answer:
        'Yes. We audit the existing code first, identify what to keep and what to refactor, and work inside your repository. We do not require a greenfield project.',
    },
    {
      question: 'Who owns the code when the project is done?',
      answer:
        'You do, fully. All source code is yours from day one. At handoff we transfer the repository, the infrastructure credentials and all assets.',
    },
    {
      question: 'What does a full-stack web application cost?',
      answer:
        'It depends on scope: an MVP, a production application with authentication, payments and an admin panel, or an enterprise multi-tenant platform. You get a ballpark figure on the free discovery call and a fixed quote before any work starts. After launch, the retainer is about 10% of the build price a month.',
    },
  ],
}
