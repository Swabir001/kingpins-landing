import React, { ReactNode } from 'react'
import { motion } from 'framer-motion'

const FROM = {
  up: { opacity: 0, y: 56 },
  left: { opacity: 0, x: -64 },
  right: { opacity: 0, x: 64 },
  scale: { opacity: 0, scale: 0.92, y: 24 },
  tilt: { opacity: 0, y: 72, rotate: -3 },
}

/** Springs content into place as it scrolls into view, once. */
export function Reveal({
  children,
  className,
  delay = 0,
  from = 'up',
}: {
  children: ReactNode
  className?: string
  delay?: number
  from?: keyof typeof FROM
}) {
  return (
    <motion.div
      className={className}
      initial={FROM[from]}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: 'spring', stiffness: 200, damping: 24, mass: 0.9, delay }}
    >
      {children}
    </motion.div>
  )
}
