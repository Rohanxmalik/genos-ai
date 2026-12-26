'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {
    number: '01',
    title: 'Discover & Audit',
    description:
      'We map your current workflows, tech stack, and pain points. No surface-level discovery calls. We dig into the systems, identify what\'s costing you time and money, and define where AI creates the highest ROI.',
  },
  {
    number: '02',
    title: 'Architect & Design',
    description:
      'We design the solution architecture, define integrations, select the right AI models, and prototype the core logic. You approve the blueprint before a single line of code ships.',
  },
  {
    number: '03',
    title: 'Build & Integrate',
    description:
      'Our engineers build the system, connect it to your existing tools, and stress-test every edge case. We deploy in stages so nothing breaks and everything is traceable.',
  },
  {
    number: '04',
    title: 'Launch & Optimize',
    description:
      'Deployment is the starting line, not the finish. We monitor performance, tune the AI based on real usage data, and iterate until the system runs like clockwork.',
  },
]

export function ProcessSteps() {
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
      gsap.from(section.querySelectorAll('.process-step'), {
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 65%', toggleActions: 'play none none none' },
      })
      const line = section.querySelector('.process-line')
      if (line) {
        gsap.from(line, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 65%', toggleActions: 'play none none none' },
        })
      }
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative py-16 md:py-24 px-[5vw] bg-white/[0.01] scroll-mt-24"
      aria-labelledby="process-heading"
    >
      <div className="max-w-7xl mx-auto">
        <span className="section-reveal block text-[0.7rem] font-semibold tracking-[0.2em] uppercase text-violet-300/80 mb-4">
          Our Process
        </span>
        <h2
          id="process-heading"
          className="section-reveal font-display text-[clamp(2rem,4vw,3.5rem)] font-normal leading-[1.05] tracking-[-0.02em] text-text-on-dark mb-4"
        >
          GenosAI&apos;s 4-Step AI Development Process
        </h2>
        <p className="section-reveal text-[1.05rem] leading-[1.65] text-white/65 max-w-[55ch] mb-12">
          GenosAI doesn&apos;t start building until we understand exactly what needs to change. Every engagement follows a structured methodology designed to ship fast and ship right.
        </p>

        <div className="relative">
          {/* Line connecting the steps on wide screens */}
          <div
            aria-hidden="true"
            className="process-line absolute left-0 right-0 top-[1.65rem] h-px bg-gradient-to-r from-white/20 via-white/10 to-transparent hidden lg:block"
          />

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {STEPS.map((step) => (
              <li key={step.number} className="process-step flex gap-5 items-start lg:flex-col lg:gap-6">
                <div className="relative z-10 flex-shrink-0 w-[3.3rem] h-[3.3rem] rounded-full border border-white/20 bg-[#0A0A0F] flex items-center justify-center">
                  <span className="font-display text-[1rem] text-white">{step.number}</span>
                </div>
                <div>
                  <h3 className="font-display text-[1.4rem] text-text-on-dark mb-3 leading-tight">{step.title}</h3>
                  <p className="text-[0.95rem] leading-[1.65] text-white/65">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
