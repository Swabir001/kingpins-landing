import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'

import { LOGO, WHATSAPP } from './data'
import { EASE, scrollToId, useScrollContainer } from './scroll'

const LINKS = [
  { label: 'Play', id: 'play' },
  { label: 'Prices', id: 'prices' },
  { label: 'Hours', id: 'hours' },
  { label: 'Find us', id: 'find-us' },
]

export function Nav() {
  const container = useScrollContainer()
  const { scrollY, scrollYProgress } = useScroll({ container: container ?? undefined })
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 })
  const [solid, setSolid] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => setSolid(v > 24))

  // Which section is in the middle of the screen
  useEffect(() => {
    const els = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const go = (id: string) => {
    setOpen(false)
    scrollToId(id)
  }

  const pill = hovered ?? active

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        className="pointer-events-auto relative mx-auto flex h-14 max-w-[1100px] items-center gap-2 rounded-full pr-2 pl-2 sm:h-16 sm:pl-3"
        onMouseLeave={() => setHovered(null)}
      >
        {/* glass body; grows more opaque once the page scrolls */}
        <div
          aria-hidden
          className={`absolute inset-0 rounded-full bg-ink/55 ring-1 ring-white/10 backdrop-blur-xl transition-opacity duration-300 ${
            solid ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <div
          aria-hidden
          className={`absolute inset-0 rounded-full bg-surface/90 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.75)] ring-1 ring-white/15 backdrop-blur-xl transition-opacity duration-300 ${
            solid ? 'opacity-100' : 'opacity-0'
          }`}
        />
        {/* reading progress along the bottom edge */}
        <div aria-hidden className="absolute inset-x-6 bottom-0 h-[2px] overflow-hidden rounded-full">
          <motion.div className="h-full origin-left bg-gold" style={{ scaleX: progress }} />
        </div>

        <button
          onClick={() => container?.current?.scrollTo({ top: 0, behavior: 'smooth' })}
          className="relative flex h-11 shrink-0 items-center gap-2.5 rounded-full pr-3"
          aria-label="Kingpins home"
        >
          <motion.img
            src={LOGO}
            alt="Kingpins"
            className="h-10 w-auto sm:h-11"
            whileHover={{ rotate: -12, scale: 1.06 }}
            transition={{ type: 'spring', stiffness: 400, damping: 14 }}
          />
          <span className="hidden text-[11px] leading-tight font-semibold text-mute lg:block">
            Bowling &amp; Arcade
            <br />
            <span className="text-white/90">Nyali, Mombasa</span>
          </span>
        </button>

        <ul className="relative mx-auto hidden items-center md:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => go(l.id)}
                onMouseEnter={() => setHovered(l.id)}
                className={`relative flex h-10 items-center rounded-full px-4 text-sm font-semibold transition-colors duration-150 ${
                  active === l.id ? 'text-white' : 'text-white/65 hover:text-white'
                }`}
              >
                {pill === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/10"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">{l.label}</span>
                {active === l.id && (
                  <motion.span
                    layoutId="nav-dot"
                    className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gold"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </button>
            </li>
          ))}
        </ul>

        <a
          href={WHATSAPP}
          target="_blank"
          rel="noreferrer"
          className="btn-red relative ml-auto hidden h-10 items-center rounded-full bg-kp px-5 text-sm font-semibold whitespace-nowrap text-white md:ml-0 md:inline-flex"
        >
          Book a lane
        </a>

        <button
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="relative ml-auto flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="pointer-events-auto mx-auto mt-2 max-w-[1100px] origin-top overflow-hidden rounded-3xl bg-surface/95 p-2 ring-1 ring-white/15 backdrop-blur-xl md:hidden"
          >
            {LINKS.map((l, i) => (
              <motion.button
                key={l.id}
                onClick={() => go(l.id)}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, ease: EASE, delay: 0.04 * i }}
                className={`flex h-12 w-full items-center justify-between rounded-2xl px-4 text-left text-base font-semibold ${
                  active === l.id ? 'bg-white/10 text-white' : 'text-white/80'
                }`}
              >
                {l.label}
                {active === l.id && <span className="h-1.5 w-1.5 rounded-full bg-gold" />}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
