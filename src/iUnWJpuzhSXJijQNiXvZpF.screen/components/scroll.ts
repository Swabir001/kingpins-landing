import { createContext, RefObject, useContext } from 'react'

/** The page scrolls inside this element, not the window. */
export const ScrollContext = createContext<RefObject<HTMLDivElement | null> | null>(null)

export function useScrollContainer() {
  return useContext(ScrollContext)
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}

export const EASE = [0.23, 1, 0.32, 1] as const
