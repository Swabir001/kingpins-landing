import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

import { LOGO } from './data'

const KEY = 'kingpins-intro-seen'

export function Intro() {
  const reduce = useReducedMotion()
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false
    try {
      return !sessionStorage.getItem(KEY)
    } catch {
      return true
    }
  })

  useEffect(() => {
    if (!show) return
    if (reduce) {
      setShow(false)
      return
    }
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {}
    const t = setTimeout(() => setShow(false), 1750)
    return () => clearTimeout(t)
  }, [show, reduce])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          role="button"
          aria-label="Skip intro"
          onClick={() => setShow(false)}
          className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-black"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3, ease: 'easeOut' } }}
        >
          {/* red glow behind the logo */}
          <motion.div
            aria-hidden
            className="absolute h-72 w-72 rounded-full bg-kp blur-[90px] sm:h-96 sm:w-96"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.55, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
          />
          <motion.div
            className="relative w-56 overflow-hidden sm:w-72"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
          >
            <img src={LOGO} alt="Kingpins" className="block w-full select-none" draggable={false} />
            {/* neon light sweep */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 mix-blend-screen"
              style={{
                background:
                  'linear-gradient(90deg, transparent, rgba(45,123,255,0.55), rgba(255,255,255,0.85), rgba(255,43,214,0.55), transparent)',
              }}
              initial={{ x: '-120%' }}
              animate={{ x: '360%' }}
              transition={{ delay: 0.55, duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
            />
          </motion.div>
          <span className="absolute bottom-8 text-xs tracking-wide text-white/40">Tap to skip</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
