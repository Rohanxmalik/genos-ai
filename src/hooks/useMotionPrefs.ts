'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'

/** Live result of a CSS media query. Returns `serverValue` during server render and hydration. */
export function useMediaQuery(query: string, serverValue = false) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  )
}

/** The visitor asked their system for less motion. */
export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)')

/** A mouse or trackpad (not touch). Hover and cursor effects only make sense here. */
export const useFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine)')

/**
 * Becomes true once the page has finished loading and the browser is idle, so decorative
 * effects (shaders, canvases, animated filters) never compete with the first paint.
 */
export function useIdleAfterLoad(timeoutMs = 2000) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let idleId: number | undefined
    let timer: ReturnType<typeof setTimeout> | undefined

    const schedule = () => {
      if ('requestIdleCallback' in window) {
        idleId = window.requestIdleCallback(() => setReady(true), { timeout: timeoutMs })
      } else {
        timer = setTimeout(() => setReady(true), 300)
      }
    }

    if (document.readyState === 'complete') schedule()
    else window.addEventListener('load', schedule, { once: true })

    return () => {
      window.removeEventListener('load', schedule)
      if (idleId !== undefined) window.cancelIdleCallback(idleId)
      if (timer !== undefined) clearTimeout(timer)
    }
  }, [timeoutMs])

  return ready
}
