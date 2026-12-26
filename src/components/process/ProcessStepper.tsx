'use client'

import { useEffect, useRef, useState } from 'react'

export type ProcessStep = {
  figure: string
  label: string
  title: string
  text: string
  /** What the client holds at the end of the step */
  gets: string[]
}

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * The four steps of an engagement. On wide screens a rail stays beside them while they scroll:
 * its line fills as you move through the steps and the step in view is marked. On phones the
 * rail is hidden and the steps simply stack. Without JavaScript every step is still there and
 * the rail's links still jump to them.
 */
export function ProcessStepper({ steps }: { steps: ProcessStep[] }) {
  const railRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const rail = railRef.current
    const list = listRef.current
    if (!rail || !list) return

    let frame = 0
    const measure = () => {
      frame = 0
      // the reading line: a little above the middle of the screen
      const line = window.innerHeight * 0.42
      const items = Array.from(list.children) as HTMLElement[]
      let current = 0
      let within = 0
      items.forEach((item, i) => {
        const box = item.getBoundingClientRect()
        if (box.top > line) return
        current = i
        within = Math.min(1, Math.max(0, (line - box.top) / box.height))
      })
      rail.style.setProperty('--pr-progress', ((current + within) / items.length).toFixed(4))
      setActive(current)
    }
    const request = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section className="c3-pr-stepper" aria-labelledby="pr-steps-title">
      <div ref={railRef} className="c3-pr-side">
        <h2 id="pr-steps-title" className="c3-mono c3-pr-rail-label">
          The engagement, step by step
        </h2>
        <nav className="c3-pr-rail" aria-label="Steps of the engagement">
          <span className="c3-pr-track" aria-hidden="true">
            <i />
          </span>
          <ol>
            {steps.map((step, i) => (
              <li key={step.title} className={i === active ? 'is-on' : i < active ? 'is-done' : undefined}>
                <a href={`#step-${i + 1}`} aria-current={i === active ? 'step' : undefined}>
                  <span className="c3-mono">{pad(i + 1)}</span>
                  <span className="c3-pr-rail-title">{step.title}</span>
                  <span className="c3-mono c3-pr-rail-fig">
                    {step.figure} {step.label}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <ol ref={listRef} className="c3-pr-steps">
        {steps.map((step, i) => (
          <li key={step.title} id={`step-${i + 1}`} className={`c3-pr-step${i === active ? ' is-on' : ''}`}>
            <p className="c3-mono c3-pr-step-num">
              <span>{pad(i + 1)}</span> / {pad(steps.length)}
            </p>
            <p className="c3-pr-step-figure">
              {step.figure} <span className="c3-mono">{step.label}</span>
            </p>
            <h3>{step.title}</h3>
            <p className="c3-pr-step-text">{step.text}</p>
            <div className="c3-pr-gets">
              <p className="c3-mono">What you get</p>
              <ul>
                {step.gets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
