import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

import { IMG } from './data'

const PHOTOS = [
  { src: IMG.reception, alt: 'Front desk and shoe counter', pos: '50% 55%' },
  { src: IMG.floorBright, alt: 'The arcade floor and lanes', pos: '50% 50%' },
  { src: IMG.snackBar, alt: 'The neon snack bar', pos: '45% 60%' },
]
const N = PHOTOS.length
const HOLD = 3200

/**
 * Venue photos that advance on their own, one step at a time: each photo
 * rests in focus, then the row glides to the next. Loops without a seam.
 */
export function HeroCards() {
  const reduce = useReducedMotion()
  const firstCard = useRef<HTMLElement>(null)
  const [step, setStep] = useState(0)
  const [idx, setIdx] = useState(N) // start in the middle copy
  const [instant, setInstant] = useState(false)
  const [paused, setPaused] = useState(false)

  // distance between card starts, kept in sync with the layout
  useLayoutEffect(() => {
    const el = firstCard.current
    if (!el) return
    const measure = () => {
      const gap = parseFloat(getComputedStyle(el.parentElement!).columnGap || '0')
      setStep(el.offsetWidth + gap)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (paused || reduce) return
    const t = setTimeout(() => {
      setInstant(false)
      setIdx((i) => i + 1)
    }, HOLD)
    return () => clearTimeout(t)
  }, [idx, paused, reduce])

  // after gliding into the last copy, jump back to the matching photo in the middle copy
  const onDone = () => {
    if (idx >= 2 * N) {
      setInstant(true)
      setIdx(idx - N)
    }
  }

  const track = [...PHOTOS, ...PHOTOS, ...PHOTOS]
  const active = idx % N

  return (
    <motion.div
      className="relative z-10 mt-8 pt-2 pb-6 sm:mt-10 sm:pb-10"
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 140, damping: 22, delay: 0.55 }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="overflow-hidden">
        <motion.div
          className="flex w-max gap-4 pl-[11vw] sm:gap-6 sm:pl-[27vw]"
          animate={{ x: -idx * step }}
          transition={instant ? { duration: 0 } : { type: 'spring', stiffness: 90, damping: 20 }}
          onAnimationComplete={onDone}
        >
          {track.map((p, i) => {
            const isActive = i === idx
            return (
              <motion.figure
                key={i}
                ref={i === 0 ? firstCard : undefined}
                aria-hidden={!isActive}
                animate={{ scale: isActive ? 1 : 0.9, opacity: isActive ? 1 : 0.45 }}
                transition={instant ? { duration: 0 } : { type: 'spring', stiffness: 120, damping: 20 }}
                className="relative w-[78vw] max-w-[620px] shrink-0 overflow-hidden rounded-2xl bg-surface shadow-[0_24px_50px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/15 sm:w-[46vw]"
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  draggable={false}
                  className="aspect-[16/10] w-full object-cover select-none"
                  style={{ objectPosition: p.pos }}
                />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-ink/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  {p.alt}
                </figcaption>
              </motion.figure>
            )
          })}
        </motion.div>
      </div>

      <div className="mt-5 flex justify-center gap-2" role="tablist" aria-label="Choose photo">
        {PHOTOS.map((p, n) => (
          <button
            key={p.src}
            role="tab"
            aria-selected={n === active}
            aria-label={p.alt}
            onClick={() => {
              setInstant(false)
              setIdx(N + n)
            }}
            className="flex h-11 w-11 items-center justify-center"
          >
            <span className="relative block h-1.5 w-8 overflow-hidden rounded-full bg-white/20">
              {n === active && (
                <motion.span
                  key={`${idx}-${paused}`}
                  className="absolute inset-0 origin-left rounded-full bg-gold"
                  initial={{ scaleX: paused || reduce ? 1 : 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: paused || reduce ? 0 : HOLD / 1000, ease: 'linear' }}
                />
              )}
            </span>
          </button>
        ))}
      </div>
    </motion.div>
  )
}
