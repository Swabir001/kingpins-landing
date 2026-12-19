import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'

import { WHATSAPP } from './data'
import { EASE } from './scroll'
import { Reveal } from './Reveal'
import { WordReveal } from './TextFx'

type Period = 'week' | 'weekend'

export function Prices() {
  const [period, setPeriod] = useState<Period>(() => {
    const d = new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi', weekday: 'short' })
    return ['Fri', 'Sat', 'Sun'].includes(d) ? 'weekend' : 'week'
  })
  const wk = period === 'weekend'

  return (
    <section id="prices" className="scroll-mt-16 py-12 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <Reveal className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
              <WordReveal text="Prices" inView />
            </h2>
            <p className="mt-3 max-w-md text-mute">
              Pay for what you play. Bowling and PS5 go up a little from Friday,
              coins and pool stay the same all week.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Choose days"
            className="relative grid w-full grid-cols-2 rounded-full bg-surface p-1 ring-1 ring-line sm:w-auto"
          >
            {(
              [
                ['week', 'Mon to Thu'],
                ['weekend', 'Fri to Sun'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                role="tab"
                aria-selected={period === id}
                onClick={() => setPeriod(id)}
                className={`relative z-10 h-11 rounded-full px-6 text-sm font-semibold whitespace-nowrap transition-colors duration-200 ${
                  period === id ? 'text-white' : 'text-mute hover:text-white'
                }`}
              >
                {period === id && (
                  <motion.span
                    layoutId="period-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-kp"
                    transition={{ duration: 0.25, ease: EASE }}
                  />
                )}
                {label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <PlanCard
            index={0}
            name="Bowling"
            tag="Most popular"
            featured
            price={wk ? '1,000' : '800'}
            unit="per person"
            points={[wk ? 'Mon to Thu: KES 800' : 'Fri to Sun: KES 1,000', 'Groups and events on WhatsApp']}
          />
          <PlanCard
            index={1}
            name="PS5"
            price={wk ? '600' : '400'}
            unit="per 30 minutes"
            points={[wk ? 'Mon to Thu: KES 400' : 'Fri to Sun: KES 600']}
          />
          <PlanCard
            index={2}
            name="Pool"
            price="250"
            unit="per game"
            points={['Same price every day']}
          />
          <CoinsCard index={3} />
        </div>

        <p className="mt-6 text-sm text-mute">Prices in Kenyan shillings, subject to change.</p>
      </div>
    </section>
  )
}

function AnimatedPrice({ value, big = true }: { value: string; big?: boolean }) {
  return (
    <span className={`relative inline-flex overflow-hidden ${big ? 'h-[36px] sm:h-[44px]' : 'h-8'}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE }}
          className={`block font-bold tracking-tight tabular-nums ${big ? 'text-[32px] leading-[36px] sm:text-[40px] sm:leading-[44px]' : 'text-[22px] leading-8 sm:text-[28px]'}`}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function PlanCard({
  index,
  name,
  tag,
  featured,
  price,
  unit,
  points,
}: {
  index: number
  name: string
  tag?: string
  featured?: boolean
  price: string
  unit: string
  points: string[]
}) {
  return (
    <Reveal
      delay={index * 0.1} from="scale"
      className={`flex flex-col rounded-xl bg-surface p-4 ring-1 sm:p-6 ${featured ? 'ring-2 ring-kp' : 'ring-line'}`}
    >
      <div className="flex h-7 items-center justify-between">
        <h3 className="text-lg font-semibold">{name}</h3>
        {tag && (
          <span className="rounded bg-kp px-2 py-1 text-[11px] font-semibold whitespace-nowrap text-white">{tag}</span>
        )}
      </div>
      <div className="mt-6 flex items-end gap-2">
        <span className="pb-1.5 text-sm font-semibold text-mute">KES</span>
        <AnimatedPrice value={price} />
      </div>
      <p className="text-sm text-mute">{unit}</p>
      <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-sm text-white/85">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-kp-bright" /> {p}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-6">
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noreferrer"
        className={`flex h-11 items-center justify-center rounded-md text-xs font-semibold sm:text-sm ${
          featured ? 'btn-red bg-kp text-white' : 'btn-glass bg-white/10 text-white'
        }`}
      >
        <span className="sm:hidden">Book now</span>
        <span className="hidden sm:inline">Book on WhatsApp</span>
      </a>
      </div>
    </Reveal>
  )
}

function CoinsCard({ index }: { index: number }) {
  const tiers = [
    { coins: 1, price: '150' },
    { coins: 5, price: '600' },
    { coins: 10, price: '1,000', best: true },
  ]
  return (
    <Reveal delay={index * 0.1} from="scale" className="flex flex-col rounded-xl bg-surface p-4 ring-1 ring-line sm:p-6">
      <div className="flex h-7 items-center">
        <h3 className="text-lg font-semibold">Arcade coins</h3>
      </div>
      <p className="mt-6 text-sm text-mute">Same price every day. One coin, one game.</p>
      <ul className="mt-4 space-y-2">
        {tiers.map((t) => (
          <li
            key={t.coins}
            className={`flex items-center justify-between rounded-lg px-3 py-2.5 ${
              t.best ? 'bg-neon-green/10 ring-1 ring-neon-green/60' : 'bg-surface-2'
            }`}
          >
            <span className="flex flex-col items-start gap-0.5 text-sm font-medium">
              <span>{t.coins} {t.coins === 1 ? 'coin' : 'coins'}</span>
              {t.best && (
                <span className="rounded bg-neon-green px-1.5 py-0.5 text-[10px] font-bold whitespace-nowrap text-ink">
                  Best value
                </span>
              )}
            </span>
            <span className="shrink-0 text-base font-bold tabular-nums sm:text-lg">
              <span className="mr-1 font-sans text-xs font-semibold text-mute">KES</span>
              {t.price}
            </span>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}
