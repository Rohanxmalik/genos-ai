import { getAllCaseStudies } from '@/lib/case-studies/case-studies'
import { ENGAGEMENT_STEPS, INDUSTRY_WORK, LANDING_FAQS, PRINCIPLES, TECH_GROUPS, WHY } from '@/lib/landing'
import { CONTACT_EMAIL, CONTENT_UPDATED, COUNTRIES_SHORT, FACTS, LINKEDIN_URL, POSITIONING, PROOF_LINE, RESULTS, SITE_URL, X_URL, ALL_SERVICES } from '@/lib/site-facts'

export const dynamic = 'force-static'

export function GET() {
  const studies = getAllCaseStudies()
  const content = `---
title: "GenosAI | Applied AI Engineering"
description: ${JSON.stringify(`${POSITIONING}. For businesses of every kind.`)}
url: ${SITE_URL}
last_updated: ${CONTENT_UPDATED}
---

# GenosAI: applied AI engineering

${POSITIONING}. We automate the repetitive part of a job, not the job, so a team gets its hours back. Founded in ${FACTS.foundedYear}. Founder-led: ${PROOF_LINE} (${COUNTRIES_SHORT}).

## Who we work with

Businesses of every kind. The repetitive work teams hand us, by industry:

${INDUSTRY_WORK.map((industry) => `- **${industry.name}**: ${industry.work}`).join('\n')}

## How a system treats your team

${PRINCIPLES.map((principle) => `- **${principle.title}.** ${principle.text}`).join('\n')}

## Services

${ALL_SERVICES.map((s) => `- **${s.name}** (${s.timeline}): ${s.summary}`).join('\n')}

A fixed quote is given before any work starts. The discovery call is free.

## Results clients have seen

- ${RESULTS.manualWork}
- ${RESULTS.responseTime}
- ${RESULTS.conversions}

## How we work

${ENGAGEMENT_STEPS.map((step, i) => `${i + 1}. **${step.title}** (${step.figure} ${step.label}): ${step.text}`).join('\n')}

## Why GenosAI

${WHY.map((reason) => `- **${reason.title}**: ${reason.text} (${reason.proof})`).join('\n')}

## Examples of larger builds

Most projects are smaller than these. These are documented end to end, with their numbers, on their own pages:

${studies.map((study) => `- **${study.seoTitle}** (${study.industry}): ${SITE_URL}/case-studies/${study.slug}`).join('\n')}

## Technology stack

${TECH_GROUPS.map((group) => `- **${group.title}**: ${group.tools.join(', ')}`).join('\n')}

## Where we work

Headquartered in India, serving businesses in the ${COUNTRIES_SHORT}. Industries: ${INDUSTRY_WORK.map((industry) => industry.name).join(', ')}.

## Questions

${LANDING_FAQS.map((faq) => `### ${faq.question}\n\n${faq.answer}`).join('\n\n')}

## Contact

- Website: ${SITE_URL}
- Email: ${CONTACT_EMAIL}
- Book a discovery call: ${SITE_URL}/strategy-call
- LinkedIn: ${LINKEDIN_URL}
- Twitter/X: ${X_URL}
`
  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' },
  })
}
