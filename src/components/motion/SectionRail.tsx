'use client'

import { useEffect, useRef, useState } from 'react'
import '@/app/motion.css'

type Section = { id: string; text: string }

/**
 * The sections of a long read, listed beside the text on wide screens, with the one being read
 * marked (after the scroll-spy and table-of-contents patterns on 21st.dev). Its entries are plain
 * in-page links; the scroll engine glides to them (see useScrollEngine). The list is read from
 * the article's own headings once the page is up, so it can never disagree with them; with fewer
 * than three headings, on narrower screens or without scripting there is no rail.
 */
export function SectionRail({ target = '.c3-article-body', label = 'On this page' }: { target?: string; label?: string }) {
  const [sections, setSections] = useState<Section[]>([])
  const [current, setCurrent] = useState('')
  const [shown, setShown] = useState(false)
  const list = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const body = document.querySelector<HTMLElement>(target)
    if (!body) return
    const heads = Array.from(body.querySelectorAll<HTMLElement>('h2[id]'))
    if (heads.length < 3) return
    let frame = 0
    let listed = false
    const update = () => {
      frame = 0
      if (!listed) {
        listed = true
        setSections(heads.map((head) => ({ id: head.id, text: (head.textContent ?? '').trim() })))
      }
      const vh = window.innerHeight
      const r = body.getBoundingClientRect()
      // on while the text itself is being read, off over the title block and the closing sections
      setShown(r.top < vh * 0.45 && r.bottom > vh * 0.55)
      let at = ''
      for (const head of heads) {
        if (head.getBoundingClientRect().top > 160) break
        at = head.id
      }
      setCurrent(at)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [target])

  // On a long read the list is taller than the screen and scrolls: keep the marked entry in sight.
  useEffect(() => {
    const marked = list.current?.querySelector<HTMLElement>('[aria-current]')
    const box = list.current
    if (!marked || !box || box.scrollHeight <= box.clientHeight) return
    const top = marked.offsetTop - box.offsetTop
    if (top < box.scrollTop + 8) box.scrollTop = Math.max(0, top - 8)
    else if (top + marked.offsetHeight > box.scrollTop + box.clientHeight - 8) box.scrollTop = top + marked.offsetHeight - box.clientHeight + 8
  }, [current])

  if (sections.length === 0) return null

  return (
    <nav className={`mo-rail${shown ? ' is-on' : ''}`} aria-label={label}>
      <p className="c3-mono">{label}</p>
      <ol ref={list} data-lenis-prevent>
        {sections.map((section) => (
          <li key={section.id}>
            <a href={`#${section.id}`} aria-current={section.id === current ? 'location' : undefined}>
              {section.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
