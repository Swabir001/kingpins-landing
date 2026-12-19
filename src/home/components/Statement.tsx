import React from 'react'
import { motion } from 'framer-motion'

import { useScrollContainer } from './scroll'

const TEXT =
  'Done with the beach? Good. Come upstairs. Bowl a few frames, lose a race to your little cousin, settle the FIFA argument once and for all, then cool off with a milkshake. That\u2019s a night at Kingpins.'

const GOLD = new Set(['upstairs.', 'Kingpins.'])

/** Words cascade in one-by-one when the section enters the viewport. */
export function Statement() {
  const container = useScrollContainer()
  const words = TEXT.split(' ')

  return (
    <section className="py-12 sm:py-20">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-8">
        <motion.p
          aria-label={TEXT}
          className="font-display text-[34px] leading-[1.15] font-bold tracking-tight sm:text-[56px] lg:text-[68px]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15, root: container ?? undefined }}
        >
          {words.map((w, i) => (
            <span key={i} aria-hidden className="mr-[0.25em] inline-block overflow-hidden">
              <motion.span
                className={`inline-block ${GOLD.has(w) ? 'text-gold' : 'text-white'}`}
                variants={{
                  hidden: { opacity: 0, y: '60%' },
                  visible: {
                    opacity: 1,
                    y: '0%',
                    transition: {
                      duration: 0.45,
                      ease: [0.23, 1, 0.32, 1],
                      delay: i * 0.055,
                    },
                  },
                }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </motion.p>
      </div>
    </section>
  )
}
