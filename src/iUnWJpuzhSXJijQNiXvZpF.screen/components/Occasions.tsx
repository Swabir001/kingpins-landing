import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

import { WHATSAPP } from './data'
import { SectionHeading } from './SectionHeading'

const OCCASIONS = [
  {
    name: 'Birthdays',
    note: 'Book a few lanes, let the kids loose in the arcade, and you’re the hero of the year.',
  },
  {
    name: 'Date night',
    note: 'Nothing breaks the ice like a gutter ball. Loser buys the milkshakes.',
  },
  {
    name: 'Team outings',
    note: 'Swap the boardroom for the lanes. One game tells you more about your colleagues than a year of meetings.',
  },
  {
    name: 'School holidays',
    note: 'Open from 10 AM on weekends. Get them off the sofa and onto the lanes.',
  },
  {
    name: 'Just because',
    note: 'You don’t need a reason. We’re open every day.',
  },
]

/** A typographic list of reasons to come, each line sliding in from alternating sides. */
export function Occasions() {
  return (
    <section className="py-12 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <SectionHeading title="Any excuse works.">
          Big group or just the two of you, there’s a lane with your name on it.
        </SectionHeading>

        <ul className="mt-12 border-t border-line">
          {OCCASIONS.map((o, i) => (
            <motion.li
              key={o.name}
              initial={{ opacity: 0, x: i % 2 ? 80 : -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ type: 'spring', stiffness: 180, damping: 24, delay: 0.05 }}
              className="border-b border-line"
            >
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="group grid items-center gap-2 py-6 sm:grid-cols-[1fr_minmax(0,380px)_auto] sm:gap-10 sm:py-8"
              >
                <span className="font-display text-4xl font-extrabold tracking-tight text-white transition-[transform,color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-3 group-hover:text-gold sm:text-6xl">
                  {o.name}
                </span>
                <span className="text-base leading-relaxed text-mute">{o.note}</span>
                <span className="hidden h-12 w-12 items-center justify-center rounded-full ring-1 ring-white/15 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:rotate-45 group-hover:bg-gold sm:flex">
                  <ArrowUpRight className="h-5 w-5 text-white transition-colors duration-200 group-hover:text-ink" />
                </span>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
