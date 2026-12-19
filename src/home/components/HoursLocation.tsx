import React from 'react'
import { Navigation } from 'lucide-react'

import { DIRECTIONS, MAP_EMBED } from './data'
import { HOURS_ROWS, nairobiNow } from './hours'
import { motion } from 'framer-motion'
import { Reveal } from './Reveal'
import { WordReveal } from './TextFx'

export function HoursLocation() {
  const { day } = nairobiNow()
  return (
    <section className="border-t border-line/60 py-12 sm:py-20">
      <div className="mx-auto grid max-w-[1200px] gap-14 px-4 sm:px-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <Reveal from="left">
          <div id="hours" className="scroll-mt-24">
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
              <WordReveal text="Opening hours" inView />
            </h2>
            <p className="mt-3 text-mute">Open every day.</p>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {HOURS_ROWS.map((r, i) => {
                const today = r.days.includes(day)
                return (
                  <motion.li
                    key={r.id}
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 0.15 + i * 0.1 }}
                    className={`relative flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 ${
                      today ? 'text-white' : 'text-white/80'
                    }`}
                  >
                    {today && <span aria-hidden className="absolute inset-y-0 -left-4 w-1 rounded-r bg-kp sm:-left-5" />}
                    <span className="flex items-center gap-3">
                      <span className={today ? 'font-semibold' : ''}>{r.label}</span>
                      {today && (
                        <span className="rounded bg-kp px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-white">
                          TODAY
                        </span>
                      )}
                    </span>
                    <span className={`font-semibold tabular-nums whitespace-nowrap ${today ? 'text-kp-bright' : ''}`}>
                      {r.hours}
                    </span>
                  </motion.li>
                )
              })}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1} from="right">
          <div id="find-us" className="scroll-mt-24">
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
              <WordReveal text="Find us" inView />
            </h2>
            <address className="mt-3 not-italic text-white/85">
              Greenwood Village, 1st floor, Greenwood Drive, Nyali, Mombasa
              <span className="mt-1 block text-sm text-mute">Plus code WPX2+FC8</span>
            </address>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ type: 'spring', stiffness: 160, damping: 22, delay: 0.2 }}
              className="mt-8 overflow-hidden rounded-xl ring-1 ring-line"
            >
              <iframe
                title="Map to Kingpins Bowling & Arcade"
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[280px] w-full border-0 sm:h-[340px]"
                style={{ filter: 'invert(92%) hue-rotate(180deg) saturate(0.6) brightness(0.9)' }}
              />
            </motion.div>
            <a
              href={DIRECTIONS}
              target="_blank"
              rel="noreferrer"
              className="btn-red mt-5 inline-flex h-12 items-center gap-2 rounded-md bg-kp px-6 font-semibold whitespace-nowrap text-white"
            >
              <Navigation className="h-4 w-4" /> Get directions
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
