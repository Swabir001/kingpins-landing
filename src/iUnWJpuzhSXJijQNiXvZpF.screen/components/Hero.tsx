import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Crown, MapPin, Phone, Star } from 'lucide-react'

import { DIRECTIONS, PHONE_LABEL, PHONE_TEL, WHATSAPP } from './data'
import { HeroCards } from './HeroCards'
import { openStatus, Status } from './hours'
import { EASE, scrollToId } from './scroll'
import { WordReveal } from './TextFx'

export function Hero({ clock = 'live' }: { clock?: 'live' | 'open' | 'closed' }) {
  const [status, setStatus] = useState<Status>(() => openStatus(clock))
  useEffect(() => {
    setStatus(openStatus(clock))
    const t = setInterval(() => setStatus(openStatus(clock)), 60_000)
    return () => clearInterval(t)
  }, [clock])

  const item = (i: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.3, ease: EASE, delay: 0.1 + i * 0.07 },
  })

  return (
    <section id="top" className="relative overflow-hidden min-h-[100svh] pt-20 sm:pt-28">
      {/* fullscreen video background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
          src="/hero.mov"
        />
        <div className="absolute inset-0 bg-ink/70" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-center px-4 text-center sm:px-8">
        <motion.a
          {...item(0)}
          href="#hours"
          onClick={(e) => {
            e.preventDefault()
            scrollToId('hours')
          }}
          className={`inline-flex h-9 items-center gap-2 rounded-full px-4 text-sm font-semibold ring-1 ${
            status.open
              ? 'bg-neon-green/10 text-neon-green ring-neon-green/30'
              : 'bg-white/5 text-white/85 ring-white/15'
          }`}
        >
          <span className={`h-2 w-2 rounded-full ${status.open ? 'live-pulse bg-neon-green' : 'bg-mute'}`} />
          {status.label}
        </motion.a>

        <h1 className="mt-5 text-[42px] leading-[0.95] font-extrabold tracking-[-0.03em] text-white sm:text-[88px] lg:text-[120px]">
          <span className="block">
            <WordReveal text="Roll with the" delay={0.15} stagger={0.08} />
          </span>
          <span className="relative inline-block text-gold">
            <motion.span
              aria-hidden
              className="absolute -top-[0.32em] left-[0.02em] inline-block text-gold"
              initial={{ y: -40, rotate: -30, opacity: 0 }}
              animate={{ y: 0, rotate: -14, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 380, damping: 14, delay: 0.75 }}
            >
              <Crown className="h-[0.42em] w-[0.42em]" strokeWidth={2.5} />
            </motion.span>
            <WordReveal text="kings." delay={0.45} />
          </span>
        </h1>

        <motion.p {...item(4)} className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-xl">
          Bowling, arcade games, PS5 and pool on the 1st floor of Greenwood Village, Nyali.
        </motion.p>

        <motion.div {...item(5)} className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="btn-red inline-flex h-[52px] items-center rounded-full bg-kp px-8 text-base font-semibold whitespace-nowrap text-white"
          >
            Book a lane
          </a>
          <button
            onClick={() => scrollToId('prices')}
            className="btn-glass inline-flex h-[52px] items-center rounded-full bg-white/[0.06] px-8 text-base font-semibold whitespace-nowrap text-white ring-1 ring-white/20"
          >
            See prices
          </button>
        </motion.div>

        <motion.ul
          {...item(6)}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-sm text-mute"
        >
          <li className="flex items-center gap-1.5">
            <Star className="h-4 w-4 fill-gold text-gold" />
            <span className="font-semibold text-white">4.7</span> on Google
          </li>
          <li>
            <a href={DIRECTIONS} target="_blank" rel="noreferrer" className="flex h-11 items-center gap-1.5 hover:text-white">
              <MapPin className="h-4 w-4" /> Greenwood Village, Nyali
            </a>
          </li>
          <li>
            <a href={PHONE_TEL} className="flex h-11 items-center gap-1.5 hover:text-white">
              <Phone className="h-4 w-4" /> {PHONE_LABEL}
            </a>
          </li>
        </motion.ul>
      </div>

      <HeroCards />
    </section>
  )
}
