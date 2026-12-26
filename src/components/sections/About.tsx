'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { WorldMap } from '@/components/ui/map'
import { ROUTES } from '@/lib/landing'
import { COUNTRIES_SHORT, PROOF_LINE } from '@/lib/site-facts'

gsap.registerPlugin(ScrollTrigger)


export function About() {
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
    })

    return () => mm.revert()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="relative py-16 md:py-24 px-[5vw] scroll-mt-24" aria-labelledby="about-heading">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-8 md:gap-16 items-start">
          <div>
            <span className="section-reveal block text-[0.7rem] font-semibold tracking-[0.2em] uppercase text-violet-300/80 mb-4">
              Who We Are
            </span>
            <h2
              id="about-heading"
              className="section-reveal font-display text-[clamp(2rem,4vw,3.5rem)] font-normal leading-[1.05] tracking-[-0.02em] text-text-on-dark"
            >
              We&apos;re engineers,
              <br />
              not salespeople.
            </h2>
          </div>
          <div className="flex flex-col gap-5 md:pt-10">
            <p className="section-reveal text-[1rem] leading-[1.75] text-white/70">
              GenosAI is an AI automation agency headquartered in India, serving businesses in the {COUNTRIES_SHORT}.
              Our founder has shipped {PROOF_LINE}, and the people you talk to are the people who build your system.
            </p>
            <p className="section-reveal text-[1rem] leading-[1.7] text-text-on-dark font-display italic">
              We don&apos;t chase hype. We ship systems that work.
            </p>
          </div>
        </div>

        {/* Global reach map */}
        <div className="section-reveal mt-12 md:mt-16">
          <WorldMap lineColor="#FFFFFF" dots={ROUTES} />
        </div>
      </div>
    </section>
  )
}
