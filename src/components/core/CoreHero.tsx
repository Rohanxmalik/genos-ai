'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/hooks/useMotionPrefs'
import { scrollPageTo } from '@/hooks/useScrollEngine'
import { PROOF_LINE, RESULTS, TAGLINE } from '@/lib/site-facts'
import type { Core } from './coreScene'

gsap.registerPlugin(ScrollTrigger)
// phones resize the window when the address bar slides away; don't re-measure for that
ScrollTrigger.config({ ignoreMobileResize: true })

/**
 * One entry per face of the core, in the order the tour presents them: five parts of a business
 * where repetitive work piles up, and a sixth face left for the visitor. Each says what the system
 * takes over and what stays with people. No industry is named in the headline, so a clothing
 * brand, a clinic and a logistics firm can each see their own week in it.
 */
const FACES: {
  color: string
  /** The part of the business it works in: the small label above its name */
  kind: string
  /** The system's name: the headline of its step */
  system: string
  /** What it does for the team */
  claim: string
  /** Three things about how it works */
  points: string[]
  /** The repetitive work it takes over */
  takes: string
  /** What stays with people */
  keeps: string
  /** Businesses it fits */
  fits: string
  /** The service page that goes deeper */
  href?: string
}[] = [
  {
    color: '#8f7dff',
    kind: 'Support and service',
    system: 'Customer Operations',
    claim: 'Answers the routine questions, tracks the orders and books the appointments, so your team has time for the customers who need a person.',
    points: ['Grounded in your own policies, catalogue and order data', 'Hands over to a person with the whole conversation', 'On the channels your customers already use'],
    takes: 'Order status, returns, bookings, common questions',
    keeps: 'Escalations, exceptions, judgement calls',
    fits: 'Clothing and retail brands · clinics · SaaS · education',
    href: '/services/conversational-ai',
  },
  {
    color: '#ff6b9a',
    kind: 'Sales and follow-up',
    system: 'Revenue Operations',
    claim: 'Replies to every enquiry in seconds, qualifies it and keeps following up, so your sales team spends the day on conversations that close.',
    points: ['A first reply by message or call, around the clock', 'Every lead scored, logged and routed in your CRM', 'Follow-ups that never depend on someone remembering'],
    takes: 'First replies, qualification, reminders, CRM updates',
    keeps: 'The relationship, the negotiation, the close',
    fits: 'Real estate · B2B sales · education · professional services',
    href: '/services/intent-scoring',
  },
  {
    color: '#2fd6b5',
    kind: 'Operations and admin',
    system: 'Back-Office Orchestration',
    claim: 'Runs orders, stock, invoices and updates across your CRM, ERP and accounting as one system, so your team handles the exceptions, not the hand-offs.',
    points: ['Connects the CRM, ERP, sheets and inbox you already run', 'Errors caught and reported, not silently passed on', 'One live view of what is done and what is stuck'],
    takes: 'Order and stock sync, invoicing, onboarding, status updates',
    keeps: 'Approvals, exceptions, supplier and customer calls',
    fits: 'Consumer brands · logistics · manufacturing · construction',
    href: '/services/process-orchestration',
  },
  {
    color: '#ffb53d',
    kind: 'Documents and records',
    system: 'Document Intelligence',
    claim: 'Reads the invoices, contracts, forms and reports, checks every figure against its source and sends your team only what needs a decision.',
    points: ['Reads scans, PDFs and spreadsheets as they arrive', 'Every figure traced back to the page it came from', 'A short list of exceptions, not a pile of files'],
    takes: 'Reading, extracting, cross-checking, filing',
    keeps: 'Sign-off, and anything the system is unsure about',
    fits: 'Finance · professional services · healthcare · real estate',
    href: '/services/applied-ai-engineering',
  },
  {
    color: '#5aa2ff',
    kind: 'Reporting and visibility',
    system: 'Decision Intelligence',
    claim: 'Puts current numbers from every tool on one screen, so nobody loses Monday to building the report.',
    points: ['Live feeds from your own databases and tools', 'A view for each role, with access to match', 'No report pulled by hand'],
    takes: 'Pulling, cleaning and combining data; recurring reports',
    keeps: 'The decisions',
    fits: 'Any team that still reports from spreadsheets',
    href: '/services/custom-dashboards',
  },
  {
    color: '#c8f250',
    kind: 'Built to order',
    system: 'Your Operation',
    claim: 'Tell us where the hours go. We find the part worth automating and build it around the way your team already works.',
    points: ['Free discovery call, reply within 24 hours', 'Fixed quote before any work starts', 'Built by the engineers you speak to'],
    takes: 'The part of the week your team would gladly hand over',
    keeps: 'Control, at every step',
    fits: 'Whatever you sell',
  },
]

/** The results the site quotes (kept in site-facts), split into a figure and its caption. */
const OUTCOMES = [RESULTS.responseTime, RESULTS.manualWork, RESULTS.conversions].map((result) => {
  const [value, ...rest] = result.split(' ')
  return { value, label: rest.join(' ') }
})

/** The parts of a business the systems sit behind, in turn: the last words of the headline. */
const RUNS = ['operations', 'sales', 'deal flow', 'inventory', 'support']

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const smooth = (t: number) => t * t * (3 - 2 * t)
const two = (n: number) => String(n).padStart(2, '0')

function Arrow() {
  return (
    <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
      <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

/**
 * The headline's last word, changing every couple of seconds. All the words share one grid
 * cell, so the line is always as wide as the longest of them and nothing around it moves.
 */
function RotatingWord() {
  const [index, setIndex] = useState(0)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const timer = setTimeout(() => setIndex((n) => (n + 1) % RUNS.length), 2300)
    return () => clearTimeout(timer)
  }, [index, reduced])

  const previous = (index + RUNS.length - 1) % RUNS.length
  return (
    <span className="c3-rotor" aria-hidden="true">
      {RUNS.map((word, n) => (
        <span key={word} className={`c3-rotor-word${n === index ? ' is-on' : n === previous ? ' is-out' : ''}`}>
          {word}.
        </span>
      ))}
    </span>
  )
}

/** How far through the stage (0 to 1) the scroll has to be for face `k` to be held still, mid-pause. */
const faceAt = (k: number) => 0.15 + (0.7 * (k + 0.35)) / 5.7

export function CoreHero() {
  const stageRef = useRef<HTMLDivElement>(null)
  // set by the effect below: moves the tour one system back (-1) or forward (+1)
  const stepRef = useRef<(dir: number) => void>(() => {})

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const q = <T extends Element>(sel: string) => stage.querySelector<T>(sel)!
    const qa = <T extends Element>(sel: string) => Array.from(stage.querySelectorAll<T>(sel))

    const canvas = q<HTMLCanvasElement>('.c3-canvas')
    const steps = qa<HTMLElement>('.c3-step')
    const tags = qa<HTMLElement>('.c3-step-tag')
    const ticks = qa<HTMLElement>('.c3-rail li')
    const specs = qa<HTMLElement>('.c3-spec')
    const callout = q<SVGSVGElement>('.c3-callout')
    const line = q<SVGPolylineElement>('.c3-callout polyline')
    const dot = q<SVGGElement>('.c3-callout g')
    const layers = {
      intro: q<HTMLElement>('.c3-intro'),
      hint: q<HTMLElement>('.c3-hint'),
      tour: q<HTMLElement>('.c3-tour'),
      end: q<HTMLElement>('.c3-end'),
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    // the same question the stylesheet asks, so the text and the core always agree on the layout
    const tallScreen = window.matchMedia('(max-aspect-ratio: 11/10)')
    const state = { p: 0 }
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    let core: Core | null = null
    let visible = true
    let disposed = false
    let shownFace = -2
    let calloutShown = true
    let bornAt = 0
    const shown: Record<string, number> = {}

    /** Sets a layer's opacity, hiding it from clicks and screen readers when it is fully out. */
    const fade = (name: keyof typeof layers, value: number) => {
      const v = Math.round(value * 100) / 100
      if (shown[name] === v) return
      shown[name] = v
      const el = layers[name]
      el.style.opacity = String(v)
      el.style.visibility = v === 0 ? 'hidden' : 'visible'
    }

    const showFace = (index: number) => {
      if (index === shownFace) return
      shownFace = index
      steps.forEach((el, i) => {
        el.classList.toggle('is-on', i === index)
        el.inert = i !== index
      })
      specs.forEach((el, i) => {
        el.classList.toggle('is-on', i === index)
        el.inert = i !== index
      })
      ticks.forEach((el, i) => el.classList.toggle('is-on', i === index))
      if (index >= 0) stage.style.setProperty('--c3-accent', FACES[index].color)
    }

    // The two buttons sit either side of the core, level with its middle, and never off the screen.
    // Where the text leaves the core no room at all, they drop to the foot of the screen instead.
    const placeNav = (slot: { x: number; y: number; fit: number }, w: number, room: boolean) => {
      stage.classList.toggle('c3-navlow', !room)
      const reach = Math.max(70, slot.fit * 0.46)
      stage.style.setProperty('--nav-y', `${slot.y.toFixed(0)}px`)
      stage.style.setProperty('--nav-left', `${Math.max(34, slot.x - reach).toFixed(0)}px`)
      stage.style.setProperty('--nav-right', `${Math.min(w - 34, slot.x + reach).toFixed(0)}px`)
    }

    // One system back or forward. The scroll still drives everything: a button only scrolls the page
    // to the middle of the next system's pause, so it lands exactly where a careful scroll would.
    let aim: { step: number; at: number } | null = null
    stepRef.current = (dir: number) => {
      const top = stage.getBoundingClientRect().top + window.scrollY
      const length = stage.offsetHeight - window.innerHeight
      // a second press while the page is still on its way counts from where the first is heading
      const from = aim && performance.now() - aim.at < 1400 ? aim.step : shownFace
      const step = Math.min(FACES.length, Math.max(-1, from + dir))
      aim = { step, at: performance.now() }
      // before the first system is the opening screen; after the last, the closing one
      const p = step < 0 ? 0 : step >= FACES.length ? 1 : faceAt(step)
      scrollPageTo(top + p * length)
    }

    // (the core loads late and may never come: the measuring below still places the two buttons)
    const size = () => {
      // the canvas, not the section: without the pin the section is far taller than the picture
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      core?.resize(w, h, Math.min(window.devicePixelRatio || 1, coarse ? 1.75 : 2))

      // Tell the scene where the text leaves room at each stage, so the core is always centred in
      // free space and sized to fit it, whatever the window's shape.
      const box = canvas.getBoundingClientRect()
      const edge = (el: Element) => {
        const r = el.getBoundingClientRect()
        return { left: r.left - box.left, right: r.right - box.left, top: r.top - box.top, bottom: r.bottom - box.top }
      }
      const proof = edge(q('.c3-proof'))
      const stepsBox = edge(q('.c3-steps'))
      const endTop = edge(layers.end).top

      if (tallScreen.matches) {
        // text stacked above or below the core (with too little room, a stage goes without the core)
        const slot = (from: number, to: number, widthShare: number) => ({
          x: w / 2,
          y: (from + to) / 2,
          fit: to - from < 80 ? 0 : Math.min(to - from, w * widthShare),
        })
        const heroSlot = slot(proof.bottom + 18, h - 58, 0.86)
        const tourSlot = slot(72, stepsBox.top - 30, 1)
        placeNav(tourSlot, w, stepsBox.top - 30 - 72 >= 80)
        return core?.layout(reduced ? { hero: heroSlot } : { hero: heroSlot, tour: tourSlot, end: slot(72, endTop - 22, 0.8) })
      }

      // text beside the core
      const pad = proof.left
      const textRight = Math.max(edge(q('.c3-h1')).right, edge(q('.c3-sub')).right, proof.right) + 24
      const heroSlot = { x: (textRight + w - pad / 2) / 2, y: h * 0.52, fit: Math.min(w - pad / 2 - textRight, h * 0.8) }
      if (reduced) return core?.layout({ hero: heroSlot })

      const specsBox = q<HTMLElement>('.c3-specs')
      const specsShown = getComputedStyle(specsBox).display !== 'none'
      const from = stepsBox.right - 20
      // the spec card sits bottom-right: the core may tuck a third of the way behind its corner
      const to = specsShown ? edge(specsBox).left + specsBox.offsetWidth * 0.35 : w - pad
      const tourSlot = { x: (from + to) / 2, y: h * 0.43, fit: Math.max(0, Math.min(to - from, h * 0.84)) }
      placeNav(tourSlot, w, true)
      core?.layout({
        hero: heroSlot,
        tour: tourSlot,
        end: { x: w / 2, y: (84 + endTop - 20) / 2, fit: Math.max(0, endTop - 104) },
      })
    }

    const frame = () => {
      // (with reduced motion there is no loop to catch up later, so a requested draw always happens)
      if (!visible && !reduced) return
      const p = state.p
      const intro = clamp01(p / 0.13)
      const raw = Math.min(5, Math.max(0, ((p - 0.15) / 0.7) * 5.7 - 0.35))
      const i = Math.min(4, Math.floor(raw))
      // each face is held for a moment, then the core turns to the next
      const tour = i + smooth(clamp01((raw - i - 0.3) / 0.4))
      const outro = clamp01((p - 0.88) / 0.11)
      const tourShown = clamp01((p - 0.11) / 0.05) * (1 - clamp01((p - 0.86) / 0.035))

      pointer.x += (pointer.tx - pointer.x) * 0.06
      pointer.y += (pointer.ty - pointer.y) * 0.06

      // The picture is optional (it loads late, and a device may have no 3D support at all);
      // the words below never wait for it.
      const now = performance.now()
      const boot = reduced ? 0 : Math.pow(1 - clamp01((now - bornAt) / 2100), 3)
      const view = core?.render({ time: now / 1000, intro, tour, outro, boot, px: pointer.x, py: pointer.y })
      if (reduced) return

      fade('intro', 1 - clamp01(p / 0.07))
      fade('hint', 1 - clamp01(p / 0.03))
      fade('tour', tourShown)
      fade('end', clamp01((p - 0.93) / 0.06))
      const active = tourShown > 0 ? Math.round(tour) : -1
      showFace(active)

      // the callout: a leader line from the small label to the face it describes
      // (only while there is a core on screen for it to point at)
      const pointing = Boolean(view?.shown && view.active >= 0 && active >= 0)
      if (pointing !== calloutShown) {
        calloutShown = pointing
        callout.style.visibility = pointing ? 'visible' : 'hidden'
      }
      if (view && pointing) {
        // (measured against the pinned picture, which stays put, not the tall stage scrolling past)
        const s = canvas.getBoundingClientRect()
        const r = tags[active].getBoundingClientRect()
        const tall = tallScreen.matches
        const from = tall ? [r.left - s.left + 1, r.top - s.top - 10] : [r.right - s.left + 14, r.top - s.top + r.height / 2]
        const dx = view.x - from[0]
        const dy = view.y - from[1]
        // a straight run from the label, then a 45° leg onto the face
        const knee = tall
          ? [from[0], view.y - Math.min(Math.abs(dx), Math.abs(dy)) * Math.sign(dy || 1)]
          : [view.x - Math.min(Math.abs(dy), Math.abs(dx)) * Math.sign(dx || 1), from[1]]
        line.setAttribute('points', `${from[0].toFixed(1)},${from[1].toFixed(1)} ${knee[0].toFixed(1)},${knee[1].toFixed(1)} ${view.x.toFixed(1)},${view.y.toFixed(1)}`)
        dot.setAttribute('transform', `translate(${view.x.toFixed(1)} ${view.y.toFixed(1)})`)
      }
    }

    const onPointer = (e: PointerEvent) => {
      pointer.tx = e.clientX / window.innerWidth - 0.5
      pointer.ty = e.clientY / window.innerHeight - 0.5
    }

    let ctx: gsap.Context | undefined
    if (!reduced) {
      stage.classList.add('c3-live')
      ctx = gsap.context(() => {
        gsap.to(state, {
          p: 1,
          ease: 'none',
          // The stylesheet does the pinning: the stage has the full scroll length and the picture
          // is `position: sticky` inside it. So the page is its final height from the first paint,
          // nothing here ever moves the scroll position, and the browser can put a returning
          // visitor back exactly where they were. This only reads how far the stage has scrolled.
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: 'bottom bottom',
            scrub: coarse ? 0.4 : 0.8,
            invalidateOnRefresh: true,
          },
        })
      }, stage)
    }

    // three.js and the scene arrive after the page has painted
    import('./coreScene')
      .then(({ createCore }) => {
        if (disposed) return
        core = createCore(canvas)
        bornAt = performance.now()
        size()
        frame()
        stage.classList.add('c3-ready')
      })
      .catch(() => stage.classList.add('c3-nogl'))
    size()
    if (!reduced) gsap.ticker.add(frame)

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[entries.length - 1].isIntersecting
        // reduced motion has no loop: draw the still picture whenever the stage comes back into view
        if (visible && reduced) frame()
      },
      { rootMargin: '120px' },
    )
    io.observe(stage)
    const onResize = () => {
      size()
      if (reduced) frame()
    }
    window.addEventListener('resize', onResize)
    document.fonts?.ready.then(() => !disposed && onResize())
    // The hero text slides up into place as it appears; the room it leaves for the core is only
    // right once that has finished, so measure again then.
    layers.intro.addEventListener('animationend', onResize)
    if (!coarse && !reduced) window.addEventListener('pointermove', onPointer, { passive: true })

    return () => {
      disposed = true
      gsap.ticker.remove(frame)
      io.disconnect()
      window.removeEventListener('resize', onResize)
      layers.intro.removeEventListener('animationend', onResize)
      window.removeEventListener('pointermove', onPointer)
      ctx?.revert()
      core?.dispose()
      stage.classList.remove('c3-live', 'c3-ready', 'c3-nogl', 'c3-navlow')
      callout.style.visibility = ''
      ;[...steps, ...specs].forEach((el) => (el.inert = false))
      Object.values(layers).forEach((el) => {
        el.style.opacity = ''
        el.style.visibility = ''
      })
    }
  }, [])

  return (
    <div ref={stageRef} className="c3-stage">
      <section className="c3-hero" aria-label="Introduction">
        <div className="c3-backdrop" aria-hidden="true" />
        <canvas className="c3-canvas" aria-hidden="true" />

        <div className="c3-intro">
          <p className="c3-eyebrow c3-mono">{TAGLINE}</p>
          <h1 className="c3-h1">
            We engineer <br />
            the AI behind <br />
            your <span className="sr-only">operations, sales, deal flow, inventory and support.</span>
            <RotatingWord />
          </h1>
          <p className="c3-sub">
            <span className="c3-wide">
              We find the part of your operations that slows your team down, and engineer an AI system to carry it.
              Your people stay in control, and get their hours back for the work that grows the business.
            </span>
            <span className="c3-tall">
              We find what slows your team down and build an AI system to carry it, with your people in control.
            </span>
          </p>
          <div className="c3-actions">
            <Link href="/strategy-call" className="c3-btn c3-mono">
              Book a discovery call <Arrow />
            </Link>
            <Link href="/services" className="c3-ghost c3-mono">
              <span className="c3-wide">See what we build</span>
              <span className="c3-tall">What we build</span>
            </Link>
          </div>
          <p className="c3-assure c3-mono">Free · reply within 24 hours · fixed quote before any work starts</p>
          <div className="c3-proof">
            <dl>
              {OUTCOMES.map((o) => (
                <div key={o.label}>
                  <dt>{o.value}</dt>
                  <dd className="c3-mono">{o.label}</dd>
                </div>
              ))}
            </dl>
            <p className="c3-mono">{PROOF_LINE}</p>
          </div>
        </div>

        <p className="c3-hint c3-mono" aria-hidden="true">
          <span>Fig. 01 · Genos core · six places we give a team its time back</span>
          <span className="c3-hint-cue">
            Scroll to open <i />
          </span>
        </p>

        <div className="c3-tour">
          <svg className="c3-callout" aria-hidden="true" focusable="false">
            <polyline />
            <g>
              <circle r="9" />
              <circle r="3" />
            </g>
          </svg>

          <ol className="c3-steps">
            {FACES.map((face, i) => (
              <li key={face.system} className="c3-step" style={{ '--c': face.color } as CSSProperties}>
                <p className="c3-step-index c3-mono">
                  <span className="c3-step-tag">
                    {two(i + 1)} <i>/ {two(FACES.length)}</i> · {face.kind}
                  </span>
                </p>
                <h2 className="c3-step-title">
                  <span className="c3-step-name">{face.system}</span> <span className="c3-step-claim">{face.claim}</span>
                </h2>
                <ul className="c3-step-points c3-mono">
                  {face.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {face.href ? (
                  <>
                    <p className="c3-step-meta c3-mono">Your team keeps: {face.keeps.replace(/^./, (c) => c.toLowerCase())}</p>
                    {/* shown wherever the detail card, which carries the same link, is not */}
                    <Link href={face.href} className="c3-step-more c3-mono">
                      See how it is built <Arrow />
                    </Link>
                  </>
                ) : (
                  <Link href="/strategy-call" className="c3-btn c3-mono c3-step-cta">
                    Book a discovery call <Arrow />
                  </Link>
                )}
              </li>
            ))}
          </ol>

          <div className="c3-specs">
            {FACES.map((face) => (
              <dl key={face.system} className="c3-spec c3-mono" style={{ '--c': face.color } as CSSProperties}>
                <div>
                  <dt>Takes over</dt>
                  <dd>{face.takes}</dd>
                </div>
                <div>
                  <dt>Your team keeps</dt>
                  <dd>{face.keeps}</dd>
                </div>
                <div>
                  <dt>Fits</dt>
                  <dd>{face.fits}</dd>
                </div>
                {face.href ? (
                  <Link href={face.href}>
                    <span>See how it is built</span>
                    <Arrow />
                  </Link>
                ) : (
                  <Link href="/strategy-call">
                    <span>Book the discovery call</span>
                    <Arrow />
                  </Link>
                )}
              </dl>
            ))}
          </div>

          <div className="c3-nav">
            <button type="button" className="c3-nav-btn is-prev" aria-label="Previous system" onClick={() => stepRef.current(-1)}>
              <Arrow />
            </button>
            <button type="button" className="c3-nav-btn is-next" aria-label="Next system" onClick={() => stepRef.current(1)}>
              <Arrow />
            </button>
          </div>

          <ol className="c3-rail" aria-hidden="true">
            {FACES.map((face) => (
              <li key={face.system} style={{ '--c': face.color } as CSSProperties} />
            ))}
          </ol>
        </div>

        <div className="c3-end">
          <p className="c3-eyebrow c3-mono">Whatever you sell · a person stays in control</p>
          <h2 className="c3-end-title">
            Hours back. Faster answers. <em>More revenue.</em>
          </h2>
          <div className="c3-actions">
            <Link href="/strategy-call" className="c3-btn c3-mono">
              Book a discovery call <Arrow />
            </Link>
            <Link href="/services" className="c3-ghost c3-mono">
              See what we build
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
