'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

// the running engine, for scrollPageTo below (null on touch screens and with reduced motion)
let engine: Lenis | null = null

/**
 * Moves the page to `top` (pixels from the top of the document): through the scroll engine where
 * it runs, so the two never fight, and with the browser's own scroll elsewhere. Visitors who
 * prefer less motion are taken there in one step. The move is locked: a mouse wheel or trackpad
 * still coasting from an earlier scroll cannot cut it short.
 */
export function scrollPageTo(top: number, seconds = 0.9) {
  if (engine) return engine.scrollTo(top, { duration: seconds, easing: (t: number) => 1 - Math.pow(1 - t, 3), lock: true, force: true })
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top, behavior: calm ? 'instant' : 'smooth' })
}

/** Where a section should sit: its top edge, less the room it asks for under the fixed header. */
const topOf = (target: Element) =>
  Math.max(0, target.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(target).scrollMarginTop) || 0))

/** What a visitor does when they take over the scrolling themselves. */
const TAKE_OVER = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const

export function useScrollEngine() {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    // A visitor who arrives on a link ending in #section. Left to itself the browser starts a slow
    // smooth scroll down a very long page, the scroll engine fights it, and it stops short. So we go
    // to the section in one step, once the page has its real height. Only for a fresh arrival: a
    // reload or the Back button keeps the place the visitor was at.
    const arrival = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    // false from the moment the visitor scrolls, taps or presses a key: after that the page is theirs
    let handsOff = true
    const toHash = () => {
      if (!handsOff || (arrival && arrival.type !== 'navigate')) return
      let id = ''
      try {
        id = decodeURIComponent(window.location.hash.slice(1))
      } catch {
        return
      }
      const target = id ? document.getElementById(id) : null
      if (!target) return
      const top = topOf(target)
      if (lenisRef.current) lenisRef.current.scrollTo(top, { immediate: true, force: true })
      else window.scrollTo({ top, behavior: 'instant' })
    }
    const hashTimer = window.setTimeout(toHash, 120)

    // The page keeps settling for a moment after arrival: web fonts reflow the text and sections
    // change height. Each time it does, the section is found again, for a few seconds or until the
    // visitor takes over. Once they have, nothing here moves the page again, not even a late "load".
    const settleObserver = new ResizeObserver(toHash)
    const stopSettling = () => {
      handsOff = false
      settleObserver.disconnect()
      window.clearTimeout(settleTimer)
      TAKE_OVER.forEach((type) => window.removeEventListener(type, stopSettling))
    }
    const settleTimer = window.setTimeout(() => settleObserver.disconnect(), 4000)
    if (window.location.hash) {
      settleObserver.observe(document.body)
      TAKE_OVER.forEach((type) => window.addEventListener(type, stopSettling, { passive: true }))
    }

    // Images and fonts change the page height as they load; re-measure scroll triggers once they're in
    const onLoaded = () => {
      ScrollTrigger.refresh()
      lenisRef.current?.resize()
      toHash()
    }
    if (document.readyState !== 'complete') window.addEventListener('load', onLoaded, { once: true })

    // Skip Lenis on touch devices — native momentum scroll is faster and ScrollTrigger
    // works directly against window scroll. Lenis on mobile causes jitter and breaks
    // ScrollTrigger updates. Also skip it for visitors who prefer reduced motion.
    const isTouch =
      window.matchMedia('(pointer: coarse)').matches ||
      'ontouchstart' in window
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (isTouch || prefersReducedMotion) {
      const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 100)
      return () => {
        window.clearTimeout(refreshId)
        window.clearTimeout(hashTimer)
        stopSettling()
        window.removeEventListener('load', onLoaded)
      }
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenisRef.current = lenis
    engine = lenis

    lenis.on('scroll', ScrollTrigger.update)

    // A link to a section of this page. Left to the browser, its own smooth jump runs against the
    // engine and loses whenever a wheel scroll is still settling, so the engine takes the link.
    const onLink = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href*="#"]') : null
      if (!link || (link.target && link.target !== '_self')) return
      const url = new URL(link.href, window.location.href)
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || url.hash.length < 2) return
      let id = ''
      try {
        id = decodeURIComponent(url.hash.slice(1))
      } catch {
        return
      }
      const target = document.getElementById(id)
      if (!target) return
      e.preventDefault()
      scrollPageTo(topOf(target))
      if (url.hash !== window.location.hash) window.history.pushState(null, '', url.hash)
      // keyboard and screen-reader users carry on from the section, as after any in-page link
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
    }
    document.addEventListener('click', onLink)

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tickerCallback)
    gsap.ticker.lagSmoothing(0)

    return () => {
      window.clearTimeout(hashTimer)
      stopSettling()
      document.removeEventListener('click', onLink)
      gsap.ticker.remove(tickerCallback)
      window.removeEventListener('load', onLoaded)
      lenis.destroy()
      lenisRef.current = null
      if (engine === lenis) engine = null
    }
  }, [])

  return lenisRef
}
