'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DataVisual, IntegrationsVisual, ProductionVisual } from './WhyGenosAIVisuals'

gsap.registerPlugin(ScrollTrigger)

const REASONS = [
  {
    Visual: IntegrationsVisual,
    label: 'Diagram of AI capabilities such as chat assistants, voice agents and decision engines connected to existing systems like a CRM, helpdesk, ERP and email',
    title: 'Fits the tools you already use',
    text: 'Every solution plugs into your existing operations, like your CRM, helpdesk, ERP and email, so your team keeps working where it already works.',
  },
  {
    Visual: DataVisual,
    label: 'A messy forwarded email turned into a structured invoice record, with an unclear field flagged for review',
    title: 'Handles messy real-world data',
    text: 'Our systems handle imperfect data, like forwarded emails and scanned documents, and flag anything uncertain for a person to check.',
  },
  {
    Visual: ProductionVisual,
    label: 'A live production monitor showing a day of workload and recent automated runs completing',
    title: 'Built for production, not demos',
    text: 'Engineered for production workloads from day one, then monitored and tuned on real usage after launch.',
  },
]

export function WhyGenosAI() {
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
      gsap.utils.toArray<HTMLElement>('.reveal-item', section).forEach((item, i) => {
        gsap.from(item, {
          y: 60,
          opacity: 0,
          duration: 0.9,
          delay: i * 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: item, start: 'top 88%', toggleActions: 'play none none none' },
        })
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <section ref={sectionRef} id="why-us" className="relative py-16 md:py-24 px-[5vw]" aria-labelledby="why-us-heading">
      {/* Background ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-1/3 -translate-x-1/2 h-[60vh] w-[70vw] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.06),transparent_60%)] blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="section-reveal inline-block text-[0.7rem] font-semibold tracking-[0.25em] uppercase text-violet-300/80 mb-4">
            Your Trusted AI Partner
          </span>
          <h2
            id="why-us-heading"
            className="section-reveal font-display text-[clamp(2rem,4.5vw,3.5rem)] font-normal leading-[1.05] tracking-[-0.02em] text-text-on-dark mb-5"
          >
            Why Teams Choose GenosAI
          </h2>
          <p className="section-reveal text-[1.05rem] leading-[1.65] text-white/65 max-w-[60ch] mx-auto">
            We combine deep technical expertise with a clear understanding of operational needs. Our AI solutions are
            dependable, practical, and built for everyday use, not just for demos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {REASONS.map(({ Visual, label, title, text }) => (
            <div key={title} className="reveal-item group">
              <div role="img" aria-label={label} className="relative h-[400px] md:h-[420px] lg:h-[480px] rounded-2xl mb-5">
                <Visual />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-white/0 transition-all duration-500 group-hover:ring-violet-400/20 pointer-events-none" />
              </div>
              <h3 className="font-display text-[1.35rem] leading-snug text-text-on-dark mb-2">{title}</h3>
              <p className="text-[0.95rem] leading-[1.7] text-white/65">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
