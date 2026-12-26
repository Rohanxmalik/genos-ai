'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { InfiniteSlider } from '@/components/ui/infinite-slider'

gsap.registerPlugin(ScrollTrigger)

// Logos are served from this site (Simple Icons, CC0), not a third-party CDN
const TOOLS = [
  { name: 'OpenAI', logo: '/images/icons/openai.svg' },
  { name: 'Claude AI', logo: '/images/icons/anthropic.svg' },
  { name: 'Google Gemini', logo: '/images/icons/googlegemini.svg' },
  { name: 'Meta', logo: '/images/icons/meta.svg' },
  { name: 'Mistral', logo: '/images/icons/mistralai.svg' },
  { name: 'Vercel', logo: '/images/icons/vercel.svg' },
  { name: 'Supabase', logo: '/images/icons/supabase.svg' },
  { name: 'GitHub', logo: '/images/icons/github.svg' },
  { name: 'Nvidia', logo: '/images/icons/nvidia.svg' },
  { name: 'AWS', logo: '/images/icons/aws.svg' },
  { name: 'Docker', logo: '/images/icons/docker.svg' },
  { name: 'Next.js', logo: '/images/icons/nextdotjs.svg' },
  { name: 'React', logo: '/images/icons/react.svg' },
  { name: 'Python', logo: '/images/icons/python.svg' },
  { name: 'Node.js', logo: '/images/icons/nodedotjs.svg' },
  { name: 'n8n', logo: '/images/icons/n8n.svg' },
]

export function TechStack() {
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
        scrollTrigger: { trigger: section, start: 'top 85%', toggleActions: 'play none none none' },
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <section ref={sectionRef} id="tech-stack" className="relative py-16 md:py-24 px-[5vw] overflow-hidden" aria-labelledby="tech-stack-heading">
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[50vh] w-[90vw] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.05),transparent_60%)] blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <span className="section-reveal inline-block text-[0.7rem] font-semibold tracking-[0.25em] uppercase text-violet-300/80 mb-4">
            Powered by the Best
          </span>
          <h2
            id="tech-stack-heading"
            className="section-reveal font-display text-[clamp(2rem,4.5vw,3.5rem)] font-normal leading-[1.05] tracking-[-0.02em] text-text-on-dark mb-4"
          >
            GenosAI Technology Stack
          </h2>
          <p className="section-reveal text-[1.05rem] leading-[1.65] text-white/65 max-w-[60ch] mx-auto">
            We pick the model and tools that fit your problem, from OpenAI, Claude and Gemini to n8n, LangChain and
            AWS.{' '}
            <Link href="/about#technology-stack" className="text-violet-300 hover:text-violet-200 underline-offset-4 hover:underline">
              See the full stack
            </Link>
          </p>
        </div>

        {/* Logo marquee */}
        <div className="section-reveal relative">
          <div className="mx-auto h-px max-w-2xl bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <div className="py-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <InfiniteSlider gap={48} reverse duration={60} durationOnHover={20}>
              {TOOLS.map((tool) => (
                <div key={tool.name} className="flex items-center gap-2.5 px-2 group">
                  <Image
                    src={tool.logo}
                    alt=""
                    width={36}
                    height={36}
                    unoptimized
                    className="h-7 w-7 md:h-9 md:w-9 pointer-events-none select-none opacity-70 transition-all duration-300 group-hover:opacity-100"
                  />
                  <span className="text-[0.75rem] font-medium text-white/65 tracking-wide group-hover:text-white/85 transition-colors duration-300">
                    {tool.name}
                  </span>
                </div>
              ))}
            </InfiniteSlider>
          </div>

          <div className="mx-auto h-px max-w-2xl bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
      </div>
    </section>
  )
}
