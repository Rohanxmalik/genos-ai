'use client'

import { useEffect, useRef, type ComponentType } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChatbotVisual } from './visuals/services/ChatbotVisual'
import { VoiceVisual } from './visuals/services/VoiceVisual'
import { WorkflowVisual } from './visuals/services/WorkflowVisual'
import { MarketingVisual } from './visuals/services/MarketingVisual'
import { LeadVisual } from './visuals/services/LeadVisual'
import { CustomAIVisual } from './visuals/services/CustomAIVisual'
import { AI_SERVICES, type Service } from '@/lib/site-facts'

gsap.registerPlugin(ScrollTrigger)

/* ─── Service Data ────────────────────────────────────────────── */

const VISUALS: Record<string, { title: string; Visual: ComponentType; label: string }> = {
  'conversational-ai': {
    title: 'AI Chatbot Development: Intelligent Virtual Assistants',
    Visual: ChatbotVisual,
    label: 'A support chatbot answering a customer question and citing the company documents it used',
  },
  'real-time-speech-ai': {
    title: 'Voice AI Agents: Smart Calling & Communication',
    Visual: VoiceVisual,
    label: 'A voice agent on a live call booking a meeting, then logging the result to the CRM',
  },
  'process-orchestration': {
    title: 'Workflow Automation: End-to-End Business Ops',
    Visual: WorkflowVisual,
    label: 'An automated workflow updating the CRM, ERP, a spreadsheet and email after a new order',
  },
  'lifecycle-automation': {
    title: 'AI Marketing Automation: Outreach & Campaign Engine',
    Visual: MarketingVisual,
    label: 'An email sequence where a pricing page visit triggers a demo invite as the lead score rises',
  },
  'intent-scoring': {
    title: 'AI Lead Qualification: Automated Scoring & Routing',
    Visual: LeadVisual,
    label: 'Inbound leads scored on budget, authority, need and timing, then routed to sales, nurture or newsletter',
  },
  'applied-ai-engineering': {
    title: 'Custom AI Development: Bespoke Enterprise Solutions',
    Visual: CustomAIVisual,
    label: 'A build log for a custom AI system connecting data, vision and language models, passing tests and going live',
  },
}

function ServiceCard({ service }: { service: Service }) {
  const visual = VISUALS[service.slug]
  if (!visual) return null
  const { Visual } = visual

  return (
    <article className="service-card flex flex-col rounded-2xl bg-[#111118] overflow-hidden border border-white/[0.05]">
      <div className="p-4 md:p-5">
        <div role="img" aria-label={visual.label} className="w-full aspect-square sm:aspect-[4/3] rounded-xl overflow-hidden">
          <Visual />
        </div>
      </div>
      <div className="flex flex-1 flex-col px-5 pb-6 md:px-6">
        <h3 className="font-display text-[clamp(1.25rem,1.8vw,1.5rem)] text-text-on-dark mb-3 leading-[1.2]">
          {visual.title}
        </h3>
        <p className="text-[0.92rem] leading-[1.7] text-white/65">{service.summary}</p>
        <div className="mt-auto pt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[0.85rem]">
            <span className="text-violet-300 font-medium">Fixed quote first</span>
            <span className="text-white/40 mx-2" aria-hidden="true">·</span>
            <span className="text-white/65">{service.timeline}</span>
          </p>
          <Link
            href={`/services/${service.slug}`}
            aria-label={`Learn more about ${service.name}`}
            className="inline-flex items-center gap-1.5 text-[0.85rem] font-medium text-violet-300 hover:text-violet-200 transition-colors"
          >
            Learn more →
          </Link>
        </div>
      </div>
    </article>
  )
}

/* ─── Main Component ─────────────────────────────────────────── */

export function ServicesGrid() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const mm = gsap.matchMedia(section)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(section.querySelectorAll('.section-reveal'), {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 80%', toggleActions: 'play none none none' },
      })
      gsap.utils.toArray<HTMLElement>('.service-card', section).forEach((card) => {
        gsap.from(card, {
          y: 40,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 90%', toggleActions: 'play none none none' },
        })
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <section ref={sectionRef} id="services" className="relative py-16 md:py-24 px-[5vw] scroll-mt-20" aria-labelledby="services-heading">
      <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
        <span className="section-reveal block text-[0.7rem] font-semibold tracking-[0.2em] uppercase text-violet-300/80 mb-4">
          Services
        </span>
        <h2
          id="services-heading"
          className="section-reveal font-display text-[clamp(2rem,4.5vw,3.8rem)] font-normal leading-[1.08] tracking-[-0.02em] text-text-on-dark mb-6"
        >
          AI Automation Services by GenosAI
        </h2>
        <p className="section-reveal text-[1.05rem] leading-[1.7] text-white/65 max-w-[60ch] mx-auto">
          Custom chatbots, voice AI agents, workflow automation and lead qualification, built for your tools and your
          data. Every project starts with a fixed quote.
        </p>
        <div className="section-reveal mt-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm text-violet-300 hover:text-violet-200 transition-colors border border-violet-400/40 hover:border-violet-300/60 rounded-full px-5 py-2"
          >
            View all services →
          </Link>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {AI_SERVICES.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </div>
    </section>
  )
}
