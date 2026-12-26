'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROOF_LINE } from '@/lib/site-facts'
import { ArmOver, ArmUnder } from './AutomatonArm'
import { GRIP, IMG, LETTER, pts, quadMatrix, round, type Pt } from './geometry'

gsap.registerPlugin(ScrollTrigger)
// phones resize the window when the address bar slides away; don't re-measure the pin for that
ScrollTrigger.config({ ignoreMobileResize: true })

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

const { A, B, C, D } = LETTER
const QUAD: Pt[] = [A, B, C, D]

/** Extra bend, in degrees, each joint has while the hand is still open and reaching. */
const OPEN: Record<string, number> = {
  t0: -4, t1: -17, t2: -7,
  i0: 4, i1: 9, i2: 10,
  m0: 4, m1: 8, m2: 9,
  r0: 3, r1: 5, r2: 6,
  l0: 2, l1: 4, l2: 4,
}

const CARDS = [
  {
    num: 'I',
    tag: 'Letter in',
    title: 'Answered',
    text: 'The reply is written and sent in seconds, in the customer’s own language.',
    foot: 'Chatbots · Voice agents',
  },
  {
    num: 'II',
    tag: 'Lead',
    title: 'Qualified',
    text: 'The enquiry is scored, routed and booked into the right calendar.',
    foot: 'Lead qualification',
  },
  {
    num: 'III',
    tag: 'Ledger',
    title: 'Filed',
    text: 'CRM, sheet and invoice are updated. Nobody retypes a thing.',
    foot: 'Workflow automation',
  },
]

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

function Arrow() {
  return (
    <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
      <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

export function ConceptHero() {
  const stageRef = useRef<HTMLDivElement>(null)

  useIsoLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const q = <T extends Element>(sel: string) => stage.querySelector<T>(sel)!
    const qa = <T extends Element>(sel: string) => Array.from(stage.querySelectorAll<T>(sel))

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      stage.classList.add('cx-ready')
      return () => stage.classList.remove('cx-ready')
    }

    stage.classList.add('cx-ready', 'cx-live')

    const hero = q<HTMLElement>('.cx-hero')
    const world = q<HTMLElement>('.cx-world')
    const overlay = q<SVGSVGElement>('.cx-overlay')
    const reachEls = qa<SVGGElement>('[data-reach]')
    const mainCard = q<HTMLElement>('.cx-card--main')
    const sideCards = qa<HTMLElement>('.cx-card--side')
    const scanTrail = q<SVGPolygonElement>('.cx-scan-trail')
    const scanLines = qa<SVGLineElement>('.cx-scan-glow, .cx-scan-line')
    const scanGroup = q<SVGGElement>('.cx-scan')

    const joints = qa<SVGGElement>('[data-joint]').map((el) => ({
      el,
      id: el.dataset.joint!,
      rest: Number(el.dataset.rest),
    }))
    const gears = qa<SVGGElement>('[data-gear]').map((el) => ({ el, id: el.dataset.gear! }))

    // Everything the animation drives, as plain numbers. One render pass turns them into the picture.
    const pose = { intro: 0, reach: 0, straight: 0, grip: 0, scan: -0.3, lift: 0, card: 0 }
    // last values written to the page, so a frame only touches what actually changed
    const last = { reach: '', scanOn: false, flat: true, air: '', sum: NaN, frame: 0 }
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    const moveWorld = { x: gsap.quickSetter(world, 'x', 'px'), y: gsap.quickSetter(world, 'y', 'px') }
    const moveText = { x: gsap.quickSetter('.cx-text', 'x', 'px'), y: gsap.quickSetter('.cx-text', 'y', 'px') }
    const onPointer = (e: PointerEvent) => {
      pointer.tx = e.clientX / window.innerWidth - 0.5
      pointer.ty = e.clientY / window.innerHeight - 0.5
    }
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    let rest = { x: 0, y: 0, w: 1, h: 1 }
    let visible = true

    const measure = () => {
      const keep = mainCard.style.transform
      mainCard.style.transform = 'none'
      const s = stage.getBoundingClientRect()
      const c = mainCard.getBoundingClientRect()
      rest = { x: c.left - s.left, y: c.top - s.top, w: c.width, h: c.height }
      mainCard.style.transform = keep
    }

    const render = () => {
      if (!visible) return
      // While nothing scroll-driven is changing, only the slow idle motion is left: half rate is plenty.
      const sum = pose.intro + pose.reach + pose.straight + pose.grip + pose.scan + pose.lift
      const leaning = Math.abs(pointer.tx - pointer.x) > 0.0004 || Math.abs(pointer.ty - pointer.y) > 0.0004
      const still = sum === last.sum && !leaning
      last.sum = sum
      if (still && last.frame++ % 2) return

      const t = performance.now() / 1000
      const calm = 1 - pose.grip
      const breath = Math.sin(t * 1.5) * calm

      if (finePointer && leaning) {
        pointer.x += (pointer.tx - pointer.x) * 0.055
        pointer.y += (pointer.ty - pointer.y) * 0.055
        const lean = 1 - pose.lift
        moveWorld.x(-pointer.x * 16 * lean)
        moveWorld.y(-pointer.y * 9 * lean)
        moveText.x(pointer.x * 6 * lean)
        moveText.y(pointer.y * 4 * lean)
      }

      // reach: starts well back, glides in during the intro, closes the gap on scroll
      const reach = (-196 + 88 * pose.intro + 108 * pose.reach + breath * 3).toFixed(2)
      if (reach !== last.reach) {
        last.reach = reach
        for (const el of reachEls) el.setAttribute('transform', `translate(${reach} 0)`)
      }

      for (const j of joints) {
        const digit = j.id[0]
        const open = digit === 't' ? calm : 1 - pose.straight
        const sway = digit === 't' ? (j.id === 't1' ? breath * 1.8 : 0) : breath * 0.7
        j.el.setAttribute('transform', `rotate(${(j.rest + OPEN[j.id] * open + sway).toFixed(2)})`)
      }

      const turn = t * 9 + pose.reach * 230 + pose.grip * 36
      for (const g of gears) {
        const deg = g.id === 'a' ? turn : g.id === 'b' ? -turn * 0.8 : turn * 1.6 + 12
        g.el.setAttribute('transform', `rotate(${deg.toFixed(2)})`)
      }

      // the bar of light that reads the letter, travelling from its free end to the held end
      const scanOn = pose.scan > -0.05 && pose.scan < 1.26
      if (scanOn !== last.scanOn) {
        last.scanOn = scanOn
        scanGroup.style.opacity = scanOn ? '1' : '0'
      }
      if (scanOn) {
        const s1 = clamp01(pose.scan)
        const s0 = clamp01(pose.scan - 0.26)
        const along = (from: Pt, to: Pt, s: number): Pt => [lerp(from[0], to[0], s), lerp(from[1], to[1], s)]
        const p1 = along(A, B, s1)
        const q1 = along(D, C, s1)
        scanTrail.setAttribute('points', pts([along(A, B, s0), p1, q1, along(D, C, s0)]))
        for (const l of scanLines) {
          l.setAttribute('x1', String(p1[0]))
          l.setAttribute('y1', String(p1[1]))
          l.setAttribute('x2', String(q1[0]))
          l.setAttribute('y2', String(q1[1]))
        }
      }

      // the slip: pinned to the painted letter's four corners, then peeling off towards its place.
      // Only measured while it is actually out of its place; otherwise it simply sits in the layout.
      if (pose.card && pose.lift < 1) {
        const o = overlay.getBoundingClientRect()
        const s = stage.getBoundingClientRect()
        const lags = [0, 0.22, 0.26, 0.05]
        const arc = Math.sin(Math.PI * pose.lift) * hero.clientHeight * 0.05
        const quad = QUAD.map(([x, y], i): Pt => {
          const e = easeOut(clamp01(pose.lift * 1.26 - lags[i]))
          const sx = o.left + (x / IMG.w) * o.width - s.left
          const sy = o.top + (y / IMG.h) * o.height - s.top
          const dx = rest.x + (i === 1 || i === 2 ? rest.w : 0)
          const dy = rest.y + (i >= 2 ? rest.h : 0)
          return [lerp(sx, dx, e) - rest.x, lerp(sy, dy, e) - arc - rest.y]
        })
        mainCard.style.transform = quadMatrix(rest.w, rest.h, quad)
        const air = Math.sin(Math.PI * pose.lift).toFixed(2)
        if (air !== last.air) {
          last.air = air
          mainCard.style.setProperty('--air', air)
        }
        last.flat = false
      } else if (!last.flat) {
        last.flat = true
        last.air = ''
        mainCard.style.transform = 'none'
        mainCard.style.setProperty('--air', '0')
      }
    }

    const ctx = gsap.context(() => {
      const draw = qa<SVGGeometryElement>('.cx-arm [data-draw]')
      const fade = qa<SVGElement>('.cx-arm [data-fade]')
      const outline = q<SVGPolygonElement>('.cx-quad-line')
      const outlineLen = outline.getTotalLength()

      // ── Intro: the hand is inked in, stroke by stroke, while it glides towards the letter ──
      draw.forEach((el) => {
        const len = el.getTotalLength()
        // (round caps make a zero-length dash show as a dot, so park the dash fully off the path)
        gsap.set(el, { strokeDasharray: `${len} ${len + 12}`, strokeDashoffset: len + 6, fillOpacity: 0 })
      })
      gsap.set(fade, { opacity: 0 })
      gsap.set(outline, { strokeDasharray: `${outlineLen} ${outlineLen + 12}`, strokeDashoffset: outlineLen + 6 })

      gsap
        .timeline({ delay: 0.35 })
        .to(pose, { intro: 1, duration: 2.6, ease: 'expo.out' }, 0)
        .to(draw, { strokeDashoffset: 0, duration: 1.25, ease: 'power2.inOut', stagger: { amount: 1.15 } }, 0.05)
        .to(draw, { fillOpacity: 1, duration: 0.9, ease: 'power1.out', stagger: { amount: 0.9 } }, 0.5)
        .to(fade, { opacity: (_i, el: Element) => (el.classList.contains('cx-a-dot') ? 0.85 : 0.42), duration: 0.9, stagger: { amount: 1 } }, 0.9)
        .set(draw, { clearProps: 'strokeDasharray,strokeDashoffset,fillOpacity' })
        .set(fade, { clearProps: 'opacity' })

      // ── Scroll: reach, take hold, read, lift, deal ──
      const coarse = window.matchMedia('(pointer: coarse)').matches
      gsap.set([mainCard, ...sideCards], { autoAlpha: 0 })
      gsap.set('.cx-card-body', { autoAlpha: 0 })
      gsap.set('.cx-card--side .cx-card-body', { autoAlpha: 1 })
      gsap.set('.cx-deck-head .cx-mono', { autoAlpha: 0, y: 12 })
      gsap.set('.cx-tick, .cx-spark line', { autoAlpha: 0 })
      gsap.set('.cx-check', { strokeDasharray: '14 20', strokeDashoffset: 17 })

      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: () => `+=${Math.round(window.innerHeight * (coarse ? 2.1 : 2.6))}`,
            pin: true,
            scrub: coarse ? 0.35 : 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: measure,
          },
        })
        // reach
        .fromTo('.cx-band', { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.7 }, 0)
        .fromTo('.cx-copy', { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -46, duration: 1.3, ease: 'power2.in' }, 0.15)
        .fromTo('.cx-aside', { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -30, duration: 1.1, ease: 'power2.in' }, 0.05)
        .to(world, { scale: 1.17, duration: 3.3, ease: 'power2.inOut' }, 0)
        .to(pose, { reach: 1, duration: 2.5, ease: 'power3.out' }, 0.25)
        .to(pose, { straight: 1, duration: 1.7, ease: 'power2.out' }, 0.9)
        // take hold
        .to(pose, { grip: 1, duration: 0.65, ease: 'back.out(2.4)' }, 2.55)
        .fromTo(
          '.cx-spark line',
          // (svgOrigin, not transformOrigin: the rays must scale around the group's origin, the grip
          // point, and not around each ray's own box)
          { autoAlpha: 0, scale: 0.2, svgOrigin: '0 0' },
          { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'power2.out', stagger: 0.012 },
          2.95,
        )
        .to('.cx-spark line', { autoAlpha: 0, scale: 1.5, duration: 0.45, ease: 'power1.in' }, 3.25)
        // read
        .to(outline, { strokeDashoffset: 0, duration: 0.95, ease: 'power2.inOut' }, 3.1)
        .to('.cx-tick', { autoAlpha: 1, duration: 0.25, stagger: 0.07 }, 3.35)
        .to(pose, { scan: 1.3, duration: 1.45, ease: 'power1.inOut' }, 3.45)
        .to('.cx-dim', { opacity: 0.45, duration: 1.4 }, 3.4)
        .to('.cx-quad-fill', { opacity: 0.42, duration: 0.35, ease: 'power2.out' }, 4.55)
        // lift
        .set(pose, { card: 1 }, 4.7)
        .to(mainCard, { autoAlpha: 1, duration: 0.22 }, 4.78)
        .to('.cx-quad-fill', { opacity: 0, duration: 0.6 }, 4.95)
        .to(pose, { lift: 1, duration: 2.35, ease: 'power2.inOut' }, 4.85)
        .to('.cx-dim', { opacity: 0.78, duration: 2.2, ease: 'power1.inOut' }, 4.85)
        .to(world, { scale: 1.07, duration: 2.6, ease: 'power2.inOut' }, 4.85)
        .to('.cx-digital', { autoAlpha: 0, duration: 1 }, 5.3)
        // the bar of light crosses the slip and leaves the finished text behind it
        .set('.cx-card--main .cx-card-body', { autoAlpha: 1 }, 5.7)
        .fromTo(mainCard, { '--wipe': '0%' }, { '--wipe': '100%', duration: 1.2, ease: 'power1.inOut' }, 5.75)
        .fromTo('.cx-card-wipe', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12 }, 5.75)
        .to('.cx-card-wipe', { autoAlpha: 0, duration: 0.2 }, 6.8)
        // deal the other two from under the first
        .set(sideCards, { autoAlpha: 1 }, 7.0)
        .fromTo(
          sideCards,
          {
            x: (_i, el: HTMLElement) => mainCard.offsetLeft - el.offsetLeft,
            y: (_i, el: HTMLElement) => mainCard.offsetTop - el.offsetTop,
            rotate: (i) => (i ? -3 : 2.5),
            transformOrigin: '50% 50%',
          },
          { x: 0, y: 0, rotate: 0, duration: 1.4, ease: 'power3.out', stagger: 0.3 },
          7.02,
        )
        .to('.cx-deck-head .cx-mono', { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 6.9)
        .fromTo(
          '.cx-deck-title .cx-line > span',
          { yPercent: 112, rotate: 2 },
          { yPercent: 0, rotate: 0, duration: 1.2, ease: 'power3.out', stagger: 0.14 },
          7,
        )
        .to('.cx-check', { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out', stagger: 0.28 }, 7.7)
        .to({}, { duration: 0.9 })

      measure()
    }, stage)

    gsap.ticker.add(render)
    const io = new IntersectionObserver((entries) => (visible = entries[entries.length - 1].isIntersecting), {
      rootMargin: '200px',
    })
    io.observe(stage)
    window.addEventListener('resize', measure)
    if (finePointer) window.addEventListener('pointermove', onPointer, { passive: true })

    return () => {
      gsap.ticker.remove(render)
      io.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('pointermove', onPointer)
      ctx.revert()
      mainCard.style.transform = ''
      mainCard.style.removeProperty('--air')
      mainCard.style.removeProperty('--wipe')
      stage.classList.remove('cx-ready', 'cx-live')
    }
  }, [])

  return (
    <div ref={stageRef} className="cx-stage">
      <section className="cx-hero" aria-label="Introduction">
        <div className="cx-world">
          <div className="cx-plate">
            <Image
              src="/concept/berck-detail.jpg"
              alt="Detail of Hans Holbein the Younger’s 1536 portrait of the merchant Derick Berck: two hands in black silk sleeves holding a letter above a red table."
              fill
              preload
              fetchPriority="high"
              sizes="(max-aspect-ratio: 4/5) 170vw, 117vw"
            />
            <svg className="cx-overlay" viewBox={`0 0 ${IMG.w} ${IMG.h}`} aria-hidden="true" focusable="false">
              <defs>
                <clipPath id="cx-behind-letter">
                  <path clipRule="evenodd" d={`M-9000,-9000H12000V12000H-9000Z M${A} L${B} L${C} L${D}Z`} />
                </clipPath>
                <clipPath id="cx-on-letter">
                  <polygon points={pts(QUAD)} />
                </clipPath>
              </defs>
              <g className="cx-arm">
                <g clipPath="url(#cx-behind-letter)">
                  <g className="cx-arm-root">
                    <g data-reach transform="translate(-108 0)">
                      <ArmUnder />
                    </g>
                  </g>
                </g>
                <g className="cx-digital">
                  <polygon className="cx-quad-fill" points={pts(QUAD)} />
                  <g className="cx-scan" clipPath="url(#cx-on-letter)" style={{ opacity: 0 }}>
                    <polygon className="cx-scan-trail" points={pts([A, A, D, D])} />
                    <line className="cx-scan-glow" />
                    <line className="cx-scan-line" />
                  </g>
                  <polygon className="cx-quad-line" points={pts(QUAD)} />
                  {QUAD.map(([x, y], i) => {
                    // crop marks just outside each corner
                    const cx = (A[0] + B[0] + C[0] + D[0]) / 4
                    const cy = (A[1] + B[1] + C[1] + D[1]) / 4
                    const len = Math.hypot(x - cx, y - cy)
                    const ox = x + ((x - cx) / len) * 26
                    const oy = y + ((y - cy) / len) * 26
                    const prev = QUAD[(i + 3) % 4]
                    const next = QUAD[(i + 1) % 4]
                    const arm = (to: Pt) => {
                      const l = Math.hypot(to[0] - x, to[1] - y)
                      return `${round(ox + ((to[0] - x) / l) * 30)},${round(oy + ((to[1] - y) / l) * 30)}`
                    }
                    return <polyline key={i} className="cx-tick" points={`${arm(prev)} ${round(ox)},${round(oy)} ${arm(next)}`} />
                  })}
                </g>
                <g className="cx-arm-root">
                  <g data-reach transform="translate(-108 0)">
                    <ArmOver />
                  </g>
                </g>
                <g className="cx-spark" transform={`translate(${GRIP[0]} ${GRIP[1]})`}>
                  {Array.from({ length: 10 }, (_, i) => {
                    const a = (i / 10) * Math.PI * 2 + 0.2
                    const r0 = 26
                    const r1 = i % 2 ? 62 : 86
                    return (
                      <line
                        key={i}
                        x1={round(r0 * Math.cos(a))}
                        y1={round(r0 * Math.sin(a))}
                        x2={round(r1 * Math.cos(a))}
                        y2={round(r1 * Math.sin(a))}
                      />
                    )
                  })}
                </g>
              </g>
            </svg>
          </div>
          <div className="cx-frame" />
        </div>

        <div className="cx-scrim" />
        <div className="cx-dim" />

        <div className="cx-band">
          <p className="cx-caption cx-caption--machine">
            <b>Fig. II</b>
            <i>Manus mechanica.</i> GenosAI, MMXXVI.
          </p>
          <p className="cx-caption cx-caption--painting">
            <b>Fig. I</b>
            Hans Holbein the Younger, <i>Derick Berck of Cologne</i>, 1536 (detail). The Metropolitan Museum of Art,
            open access.
          </p>
          <div className="cx-cue cx-mono" aria-hidden="true">
            Scroll
            <i />
          </div>
        </div>

        <div className="cx-text">
          <div className="cx-copy">
            <p className="cx-eyebrow cx-mono">Anno MMXXVI · AI systems, built to order</p>
            <h1 className="cx-h1">
              <span className="cx-line">
                <span>Hand over</span>
              </span>{' '}
              <span className="cx-line">
                <span>
                  the <em>busywork.</em>
                </span>
              </span>
            </h1>
          </div>
          <div className="cx-aside">
            <p className="cx-sub">
              In 1536 a merchant answered every letter by hand. GenosAI builds the AI systems that answer, qualify and
              file for you. <strong>{PROOF_LINE}.</strong>
            </p>
            <div className="cx-actions">
              <Link href="/strategy-call" className="cx-btn cx-mono">
                Book a free strategy call <Arrow />
              </Link>
              <Link href="/case-studies" className="cx-link cx-mono">
                See the work
              </Link>
            </div>
          </div>
        </div>

        <header className="cx-nav">
          <Link href="/" className="cx-wordmark" aria-label="GenosAI home">
            Genos<em>AI</em>
          </Link>
          <nav aria-label="Concept navigation">
            <ul className="cx-nav-links cx-mono">
              <li>
                <Link href="/case-studies">Work</Link>
              </li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>
                <Link href="/#process">Process</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
            </ul>
          </nav>
          <Link href="/strategy-call" className="cx-nav-cta cx-mono">
            Book a call
          </Link>
        </header>
      </section>

      <div className="cx-deck">
        <div className="cx-deck-head">
          <p className="cx-deck-kicker cx-mono">Fig. III · The same letter, MMXXVI</p>
          <h2 className="cx-deck-title">
            <span className="cx-line">
              <span>Answered. Qualified. Filed.</span>
            </span>{' '}
            <span className="cx-line">
              <span>
                <em>Before the ink is dry.</em>
              </span>
            </span>
          </h2>
        </div>
        <ol className="cx-cards">
          {CARDS.map((card, i) => (
            <li key={card.num} className={`cx-card ${i === 0 ? 'cx-card--main' : 'cx-card--side'}`}>
              <div className="cx-card-body">
                <div className="cx-card-top cx-mono">
                  <span className="cx-card-num">{card.num}</span>
                  <span>{card.tag}</span>
                </div>
                <h3 className="cx-card-title">{card.title}</h3>
                <p className="cx-card-text">{card.text}</p>
                <div className="cx-card-foot cx-mono">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <circle cx="7" cy="7" r="6.4" stroke="currentColor" strokeWidth="1" />
                    <path className="cx-check" d="M4 7.2l2.1 2.1L10.2 5" stroke="currentColor" strokeWidth="1.3" />
                  </svg>
                  {card.foot}
                </div>
              </div>
              {i === 0 && (
                <>
                  <div className="cx-card-script" aria-hidden="true" />
                  <div className="cx-card-wipe" aria-hidden="true" />
                </>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
