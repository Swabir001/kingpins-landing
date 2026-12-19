import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import { EASE } from './scroll'

/** Words rise into place one after another, each from behind its own mask. */
export function WordReveal({
  text,
  inView = false,
  delay = 0,
  stagger = 0.06,
}: {
  text: string
  inView?: boolean
  delay?: number
  stagger?: number
}) {
  const words = text.split(' ')
  const trigger = inView
    ? { whileInView: 'show', viewport: { once: true, amount: 0.6 } }
    : { animate: 'show' }
  return (
    <motion.span
      aria-label={text}
      className="inline"
      initial="hidden"
      {...trigger}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom -mb-[0.12em]">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: '105%' }, show: { y: '0%' } }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && '\u00A0'}
        </span>
      ))}
    </motion.span>
  )
}

/** One word that swaps for the next every couple of seconds. */
export function RotatingWord({ words, interval = 2000 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % words.length), interval)
    return () => clearInterval(t)
  }, [words.length, interval])
  return (
    <span className="relative inline-flex h-[1.4em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.28, ease: EASE }}
          className="inline-block whitespace-nowrap"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
