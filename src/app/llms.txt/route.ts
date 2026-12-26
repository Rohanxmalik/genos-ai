import {
  ALL_SERVICES,
  CONTACT_EMAIL,
  COUNTRIES,
  COUNTRIES_SHORT,
  FACT_TEXT,
  FACTS,
  LINKEDIN_URL,
  POSITIONING,
  RESULTS_SENTENCE,
  SITE_URL,
  X_URL,
} from '@/lib/site-facts'
import { INDUSTRIES, PRINCIPLES, TECH_GROUPS } from '@/lib/landing'

// /llms.txt: a plain-text summary for AI assistants. Built from the same facts as the pages,
// so it can't drift from what the site says.

const serviceLines = ALL_SERVICES.map(
  (s) => `- **${s.name}**: ${s.summary} Delivery: ${s.timeline}.`,
).join('\n')

const timeOf = (slug: string) => ALL_SERVICES.find((s) => s.slug === slug)?.timeline ?? FACT_TEXT.delivery

const content = `# GenosAI

## About

GenosAI is an applied AI engineering firm. ${POSITIONING}. It works with businesses of every kind (${INDUSTRIES.join(', ')}); it automates the repetitive part of a job, not the job, so a team gets its hours back. Founded in ${FACTS.foundedYear} and founder-led: ${FACT_TEXT.projects} projects for ${FACT_TEXT.clients} clients across ${FACT_TEXT.countries} countries (${COUNTRIES_SHORT}), with a 98% client retention rate. We are engineers, not salespeople — every system we build is production-grade from day one.

Website: ${SITE_URL}
Email: ${CONTACT_EMAIL}
Book a discovery call: ${SITE_URL}/strategy-call

## How a GenosAI system treats your team

${PRINCIPLES.map((principle) => `- **${principle.title}.** ${principle.text}`).join('\n')}

## Services and Pricing

GenosAI builds custom AI systems. Every project is scoped to the client's operation, so GenosAI does not publish a price list: a ballpark figure is given on the free discovery call and a fixed quote before work begins.

${serviceLines}

All projects include a free 30-minute discovery call, a fixed quote before work begins, and a company audit of ${FACT_TEXT.audit} before anything is built. After launch, maintenance is a monthly retainer of ${FACT_TEXT.retainer} covering ${FACT_TEXT.retainerCovers}. ${FACT_TEXT.retainerRule} No hidden fees.

## Locations

- Global remote agency (serves clients worldwide)
- Primary markets: ${COUNTRIES.join(', ')}

## Contact

- Email: ${CONTACT_EMAIL}
- Website: ${SITE_URL}
- Book a call: ${SITE_URL}/strategy-call
- LinkedIn: ${LINKEDIN_URL}
- Twitter/X: ${X_URL}

## Service Area

United States, United Kingdom, United Arab Emirates, India, Australia, New Zealand, Nigeria, Kuwait, Canada, Singapore, Germany, Netherlands — and any English-speaking market worldwide.

## Key Facts

- Founded: ${FACTS.foundedYear}
- Projects delivered: ${FACT_TEXT.projects}
- Clients: ${FACT_TEXT.clients}
- Client retention rate: 98%
- Countries served: ${FACT_TEXT.countries} (${COUNTRIES_SHORT})
- Typical project delivery: ${FACT_TEXT.delivery}
${TECH_GROUPS.map((group) => `- ${group.short}: ${group.tools.join(', ')}`).join('\n')}
- Team size: 10–50 engineers

## What Makes Us Different

GenosAI stands apart because we are engineers who understand operations, not salespeople who outsource delivery. Every system we build is production-grade from day one — no duct-tape integrations, no "phase 2" handoffs. Our 98% client retention rate and ${FACT_TEXT.projects} delivered projects across ${FACT_TEXT.countries} countries speak louder than any promise. We combine deep expertise in the latest AI models (GPT-4o, Claude, Gemini) with hands-on experience in Make, n8n, LangChain, and CRM integrations to deliver measurable results: ${RESULTS_SENTENCE}.

## Frequently Asked Questions

**What does a conversational AI system from GenosAI cost?**
It depends on scope: a support assistant on a fixed knowledge base, a lead qualification system wired into your CRM, or a fully custom, multi-integration build. GenosAI gives a ballpark figure on the free discovery call and a fixed quote before work begins. Delivery is ${timeOf('conversational-ai')}.

**How much does a real-time speech AI system cost?**
It depends on call volume, CRM integrations, and script complexity. GenosAI gives a ballpark figure on the free discovery call and a fixed quote before work begins. Delivery is ${timeOf('real-time-speech-ai')}.

**How long does a GenosAI project take?**
Most projects ship in ${FACT_TEXT.delivery}. Every project starts with a company audit of ${FACT_TEXT.audit}. A typical automation for a mid-sized company then takes about a month to build, and larger systems take longer. We provide a firm timeline before starting.

**What industries does GenosAI work with?**
GenosAI works with businesses of every kind: ${INDUSTRIES.join(', ')}. If part of your team's week is repetitive manual work, we can take it off their desks, whatever the industry, and keep your people in control of it.

**Does GenosAI work with clients outside India?**
Yes. GenosAI has delivered ${FACT_TEXT.projects} projects across the ${COUNTRIES_SHORT}. We work fully remote with async communication and timezone-overlap windows. 80%+ of our clients are outside India.

**What AI models does GenosAI use?**
GenosAI builds with OpenAI GPT-4o, Anthropic Claude, Google Gemini, Meta LLaMA, and other leading models. We choose the right model for your use case — not the most expensive one. For automation orchestration we use Make, n8n, LangChain, and CrewAI.

**What results can I expect from a GenosAI automation?**
GenosAI clients typically see ${RESULTS_SENTENCE}. One logistics client saved $2,400/month by replacing 4 SaaS subscriptions with a single GenosAI-built automation suite. Results are measurable from week one.

**Can GenosAI replace my current SaaS tools?**
Often, yes. GenosAI frequently replaces stacks of 3–5 SaaS tools with a single custom-built automation — saving clients $500–$3,000/month in subscriptions while gaining better control and customization.

**What does the discovery call include?**
The free 30-minute discovery call covers: audit of your current workflows, identification of your top 3 automation opportunities, a recommended solution approach, and a transparent project estimate. No commitment required. Book at ${SITE_URL}/strategy-call.

**Do I need to maintain the system after launch?**
No. GenosAI builds systems designed to run independently. On the retainer, ${FACT_TEXT.retainer}, GenosAI maintains and tunes them and makes the changes you ask for as you use them. ${FACT_TEXT.retainerRule}

## Markdown Mirrors (Clean AI-Readable Versions)

These pages have a plain markdown mirror: the clean content without navigation, scripts, or layout chrome.

- ${SITE_URL}/index.md
- ${SITE_URL}/services/index.md
${ALL_SERVICES.map((x) => `- ${SITE_URL}/services/${x.slug}/index.md`).join('\n')}
- ${SITE_URL}/about/index.md
- ${SITE_URL}/strategy-call/index.md

## Site Pages

- Services: ${SITE_URL}/services
- Case studies: ${SITE_URL}/case-studies
- Process (how we work): ${SITE_URL}/process
- Pricing and tiers: ${SITE_URL}/pricing
- Technology stack: ${SITE_URL}/technology
- About: ${SITE_URL}/about
- FAQ: ${SITE_URL}/faq
- Blog: ${SITE_URL}/blog
- Contact: ${SITE_URL}/contact
- Book a discovery call: ${SITE_URL}/strategy-call
`

export const dynamic = 'force-static'

export function GET() {
  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  })
}
