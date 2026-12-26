'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, useInView } from 'framer-motion'
import { FloatingPaths } from '@/components/ui/background-paths'
import { CONTACT_EMAIL } from '@/lib/site-facts'
import { useReducedMotion } from '@/hooks/useMotionPrefs'

gsap.registerPlugin(ScrollTrigger)

const TITLES = ['not from you?', 'wait till tomorrow?', 'Time to catch up.']

export function CTASection() {
  const sectionRef = useRef<HTMLElement>(null)
  // Wide margin: the lines switch between still and animated while the section is off screen
  const inView = useInView(sectionRef, { margin: '300px 0px' })
  const reducedMotion = useReducedMotion()
  const animate = inView && !reducedMotion
  const [titleNumber, setTitleNumber] = useState(0)

  useEffect(() => {
    if (!animate) return
    const timeoutId = setTimeout(() => {
      setTitleNumber((prev) => (prev === TITLES.length - 1 ? 0 : prev + 1))
    }, 2000)
    return () => clearTimeout(timeoutId)
  }, [titleNumber, animate])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const mm = gsap.matchMedia(section)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(section.querySelectorAll('.cta-reveal'), {
        y: 50,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 80%', toggleActions: 'play none none none' },
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <section ref={sectionRef} id="contact" className="relative py-20 md:py-28 px-[5vw] overflow-hidden" aria-labelledby="contact-heading">
      <div className="absolute inset-0">
        <FloatingPaths position={1} animate={animate} />
        <FloatingPaths position={-1} animate={animate} />
      </div>
      {/* Darkens the lines behind the text so it stays readable */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_center,rgba(10,10,15,0.92)_0%,rgba(10,10,15,0.75)_45%,rgba(10,10,15,0)_80%)]"
      />
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2
          id="contact-heading"
          className="cta-reveal font-display text-[clamp(1.6rem,3.8vw,3rem)] font-normal leading-[1.15] tracking-[-0.02em] text-text-on-dark mb-6"
        >
          <span className="block sm:whitespace-nowrap">Your users are already using AI everywhere.</span>
          <span className="sr-only">Why not from you?</span>
          <span aria-hidden="true" className="block whitespace-nowrap">
            <motion.span
              className="inline text-white"
              animate={{ opacity: titleNumber === 2 ? 0 : 1 }}
              transition={{ duration: 0.3 }}
              style={{ display: titleNumber === 2 ? 'none' : 'inline' }}
            >
              Why{' '}
            </motion.span>
            <span className="relative inline-block h-[1.15em] overflow-hidden align-bottom">
              <span className="invisible">wait till tomorrow?</span>
              {TITLES.map((title, index) => (
                <motion.span
                  key={title}
                  className="absolute left-0 top-0 inline-block text-white"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 50 }}
                  animate={
                    titleNumber === index
                      ? { y: 0, opacity: 1 }
                      : { y: titleNumber > index ? '-150%' : '150%', opacity: 0 }
                  }
                >
                  {title}
                </motion.span>
              ))}
            </span>
          </span>
        </h2>
        <p className="cta-reveal text-[1.1rem] leading-[1.65] text-white/75 mb-10 max-w-[45ch] mx-auto">
          Book a discovery call with GenosAI. We&apos;ll audit your workflows, identify the highest-impact automations, and show you exactly what&apos;s possible.
        </p>
        <div className="cta-reveal">
          <Link
            href="/strategy-call"
            className="inline-block px-6 sm:px-10 py-4 text-[0.82rem] sm:text-[0.9rem] font-semibold tracking-[0.04em] sm:tracking-[0.08em] uppercase whitespace-nowrap bg-white text-[#0A0A0F] rounded-full transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_40px_rgba(255,255,255,0.15)] motion-reduce:hover:translate-y-0"
          >
            Book Your Free Discovery Call
          </Link>
        </div>
        <p className="cta-reveal mt-6 text-[0.85rem] text-white/65">
          Or email us directly:{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-white/85 underline-offset-4 hover:underline hover:text-white transition-colors">
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </section>
  )
}
