import { AI_SERVICE_DETAILS, WEB_SERVICE_DETAILS, type ServiceDetail } from '@/lib/services'
import { CONTENT_UPDATED, FACT_TEXT, PROOF_LINE, SITE_URL } from '@/lib/site-facts'

const entry = (s: ServiceDetail) => `### ${s.name}
**Delivery:** ${s.timeline}

${s.summary}

- Takes over: ${s.relief}
- Your team keeps: ${s.keeps}

[Full details](${SITE_URL}/services/${s.slug})`

const content = `---
title: "Services | GenosAI"
description: ${JSON.stringify(`The AI systems GenosAI engineers, each with the repetitive work it takes off a team and what stays with your people. A fixed quote before any work starts. Typical delivery: ${FACT_TEXT.delivery}.`)}
url: ${SITE_URL}/services
last_updated: ${CONTENT_UPDATED}
---

# Services: GenosAI

Each system takes a kind of repetitive work off your team and leaves your people in charge. Production-grade, built for your processes and tools. Founder-led: ${PROOF_LINE}. Typical delivery: ${FACT_TEXT.delivery}. A fixed quote is given before any work starts.

## AI systems

${AI_SERVICE_DETAILS.map(entry).join('\n\n')}

## Web engineering

${WEB_SERVICE_DETAILS.map(entry).join('\n\n')}

## Get started

Book a free 30-minute discovery call: ${SITE_URL}/strategy-call

We find where your team's hours go, rank your top 3 opportunities and give you a ballpark figure. A fixed quote follows before any work starts. No commitment required.
`

export const dynamic = 'force-static'

export function GET() {
  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' },
  })
}
