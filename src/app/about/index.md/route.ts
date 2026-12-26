import { INDUSTRY_WORK, PRINCIPLES, TECH_GROUPS } from '@/lib/landing'
import { AI_SERVICES, COUNTRIES_SHORT, FACT_TEXT, FACTS, POSITIONING, PROOF_LINE } from '@/lib/site-facts'

export async function GET() {
  const content = `---
title: "About GenosAI | Applied AI Engineering"
description: ${JSON.stringify(`GenosAI is an applied AI engineering firm founded in ${FACTS.foundedYear}. Founder-led: ${PROOF_LINE}: ${COUNTRIES_SHORT}.`)}
url: https://genosai.tech/about
last_updated: ${new Date().toISOString().split('T')[0]}
---

# About GenosAI

GenosAI is an applied AI engineering firm founded in ${FACTS.foundedYear}. ${POSITIONING}. We work with businesses of every kind, and we are not here to replace anyone: we take the repetitive work off a team's desk so the hours go back to the work that needs people.

## What We Believe

${PRINCIPLES.map((principle) => `- **${principle.title}.** ${principle.text}`).join('\n')}

## Key Stats

- **${FACT_TEXT.projects}** projects for **${FACT_TEXT.clients}** clients, delivered by our founder
- **${FACT_TEXT.countries}** countries served (${COUNTRIES_SHORT})
- **${FACT_TEXT.delivery}** typical delivery
- **${FACTS.foundedYear}** year founded

## What We Do

GenosAI builds custom AI systems — not templates, not white-labeled SaaS tools, not proofs of concept. Every system we deliver is production-grade from day one and built specifically for your business processes, data, and goals.

Core services: ${AI_SERVICES.map((x) => x.name).join(', ')}. Most projects ship in ${FACT_TEXT.delivery}, with a firm quote before work begins.

## How We Work

1. **Free discovery call** — Thirty minutes. We learn where your team's hours go and give you a ballpark figure.
2. **Fixed quote and timeline** — Clear scope, price, and delivery date before any work begins.
3. **Company audit** — ${FACT_TEXT.audit} with team members, managers and department heads. Then we decide what to build, and what not to build.
4. **Build, deploy and hand off** — Build in sprints with regular progress updates, deploy to production, document everything. After launch, maintenance is a monthly retainer of ${FACT_TEXT.retainer}.

## What Makes Us Different

- Engineers, not salespeople — the people who talk to you build your system
- Production-grade from day one — no prototypes, no "phase 2" promises
- Transparent pricing — fixed price and timeline agreed upfront
- Results focus — we track time saved, revenue generated, leads qualified

## Technology Stack

${TECH_GROUPS.map((group) => `- **${group.title}:** ${group.tools.join(', ')}`).join('\n')}

## Industries Served

${INDUSTRY_WORK.map((industry) => `- **${industry.name}**: ${industry.work}`).join('\n')}

## Contact

- Website: https://genosai.tech
- Email: hello@genosai.tech
- Book a discovery call: https://genosai.tech/strategy-call
- LinkedIn: https://www.linkedin.com/company/genosai
- Twitter/X: https://x.com/AiGenos81577
`

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  })
}
