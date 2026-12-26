import { RESULTS } from '@/lib/site-facts'

export async function GET() {
  const content = `---
title: "Book a Discovery Call | GenosAI"
description: "Book a free 30-minute discovery call with GenosAI. We audit your workflows, identify automation opportunities, and give you a transparent quote. No commitment required."
url: https://genosai.tech/strategy-call
last_updated: ${new Date().toISOString().split('T')[0]}
---

# Book a Discovery Call — GenosAI

GenosAI offers a free 30-minute discovery call for all prospective clients.

## What the Call Covers

1. **Workflow audit** — We review your current tools, processes, and manual work to identify where automation can have the most impact.
2. **Opportunity mapping** — We identify your top 3 automation opportunities ranked by ROI and implementation effort.
3. **Solution recommendation** — We recommend the right service and technical approach for your specific situation.
4. **Ballpark figure** — You receive an approximate price before the call ends. A fixed quote follows before any work starts, then a company audit of 1–2 weeks. No hidden fees, no vague proposals.

No commitment required. You leave with a clear action plan regardless of whether you work with us.

## Typical Results After Working With GenosAI

- ${RESULTS.manualWork}
- ${RESULTS.responseTime}
- ${RESULTS.conversions}
- $500–$3,000/month saved by replacing SaaS tools with custom automation

## Book Your Call

Visit https://genosai.tech/strategy-call to schedule.

## Contact

- Email: hello@genosai.tech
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
