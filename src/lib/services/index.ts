// Every service page, in the order the site lists them. The prices and timelines here must match
// the short list in site-facts.ts (the one the rest of the site quotes); the check at the bottom
// stops the build if they ever drift apart.

import { ALL_SERVICES } from '@/lib/site-facts'
import { service as threeDWeb } from './3d-web-experiences'
import { service as appliedAi } from './applied-ai-engineering'
import { service as conversationalAi } from './conversational-ai'
import { service as dashboards } from './custom-dashboards'
import { service as storefronts } from './ecommerce-storefronts'
import { service as webApps } from './fullstack-web-apps'
import { service as intentScoring } from './intent-scoring'
import { service as lifecycle } from './lifecycle-automation'
import { service as orchestration } from './process-orchestration'
import { service as speechAi } from './real-time-speech-ai'
import type { ServiceDetail } from './types'

export type { ServiceDetail } from './types'

export const AI_SERVICE_DETAILS: ServiceDetail[] = [conversationalAi, speechAi, orchestration, lifecycle, intentScoring, appliedAi]
export const WEB_SERVICE_DETAILS: ServiceDetail[] = [threeDWeb, dashboards, webApps, storefronts]
export const SERVICE_DETAILS: ServiceDetail[] = [...AI_SERVICE_DETAILS, ...WEB_SERVICE_DETAILS]

export const getService = (slug: string) => SERVICE_DETAILS.find((s) => s.slug === slug) ?? null

for (const detail of SERVICE_DETAILS) {
  const fact = ALL_SERVICES.find((s) => s.slug === detail.slug)
  if (!fact) throw new Error(`Service "${detail.slug}" has a page but is missing from site-facts.ts`)
  if (fact.timeline !== detail.timeline || fact.name !== detail.name) {
    throw new Error(`Service "${detail.slug}": name, price or timeline differs between its page data and site-facts.ts`)
  }
}

/** The page as plain markdown, for the /index.md mirrors that AI tools read. */
export function serviceMarkdown(s: ServiceDetail, siteUrl: string) {
  return `---
title: ${JSON.stringify(`${s.metaTitle} | GenosAI`)}
description: ${JSON.stringify(s.metaDescription)}
url: ${siteUrl}/services/${s.slug}
---

# ${s.name}

${s.headline}

${s.summary}

- Delivery: ${s.timeline}
- Price: a ballpark figure on the discovery call, a fixed quote before any work starts

## What changes for your team

- It takes over: ${s.relief}
- Your team keeps: ${s.keeps}

## In numbers

${s.stats.map((x) => `- **${x.value}** ${x.label}`).join('\n')}

## What we build

${s.builds.map((b) => `- **${b.title}.** ${b.text}`).join('\n')}

## Who it is for

${s.fit.map((f) => `- ${f}`).join('\n')}

## Scopes

${s.tiers.map((t) => `- **${t.name}**: ${t.detail}`).join('\n')}

A fixed quote is given before any work starts. The discovery call is free.

## Built with

${s.stack.join(', ')}

## Questions

${s.faqs.map((f) => `**${f.question}**\n${f.answer}`).join('\n\n')}

## Book a call

${siteUrl}/strategy-call
`
}
