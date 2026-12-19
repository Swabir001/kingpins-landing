import React from 'react'
import { motion } from 'framer-motion'

import { ACTIVITIES, NEON_HEX } from './data'
import { Media } from './Media'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

/** Everything on the floor: a swipe row on phones, a grid from tablet up. */
export function FloorRow() {
  return (
    <section id="play" className="scroll-mt-20 py-12 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <Reveal>
          <SectionHeading title="What's on the floor">
            Nine ways to play under one roof. Pick one, then pick another.
          </SectionHeading>
        </Reveal>
      </div>

      <div className="mx-auto mt-8 grid max-w-[1200px] grid-cols-2 gap-3 px-4 sm:mt-10 sm:gap-x-6 sm:gap-y-10 sm:px-8 lg:grid-cols-3">
        {ACTIVITIES.map((a, i) => {
          const hex = NEON_HEX[a.neon]
          return (
            <Reveal
              key={a.id}
              delay={(i % 3) * 0.09}
              from="tilt"
            >
              <article className="group flex h-full flex-col transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1.5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface sm:aspect-[16/10]">
                  <div className="absolute inset-0 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]">
                    <motion.div
                      className="absolute inset-0"
                      initial={{ scale: 1.3 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ type: 'spring', stiffness: 90, damping: 22, delay: (i % 3) * 0.09 }}
                    >
                      <Media src={a.src} alt={a.title} pos={a.pos} label={a.title} file={a.file} neon={a.neon} />
                    </motion.div>
                  </div>
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
                    style={{ boxShadow: `inset 0 0 0 1px ${hex}aa, inset 0 0 28px ${hex}33` }}
                  />
                </div>
                <div className="mt-2 sm:mt-4">
                  <h3 className="text-sm font-semibold text-white sm:text-lg">{a.title}</h3>
                  {a.price && <p className="text-xs text-white/70 sm:text-sm sm:font-medium sm:text-white/90">{a.price}</p>}
                </div>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-mute sm:line-clamp-none sm:text-sm">{a.line}</p>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
