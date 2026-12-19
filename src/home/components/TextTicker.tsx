import React from 'react'
import { Crown } from 'lucide-react'

const WORDS = ['Bowling', 'Arcade', 'PS5', 'Pool', 'Air hockey', 'Racing', 'Basketball', 'Snacks']

/** Two crossed bands of words sliding in opposite directions. */
export function TextTicker() {
  return (
    <div className="relative z-20 -mt-6 overflow-hidden py-10 sm:-mt-10 sm:py-14" aria-hidden>
      {/* back band, gold, runs right */}
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[3deg] bg-gold py-3 sm:py-4">
        <Band words={WORDS} reverse dark />
      </div>
      {/* front band, runs left */}
      <div className="relative -mx-[5%] -rotate-[2deg] border-y border-line bg-ink py-4 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.7)] sm:py-5">
        <Band words={WORDS} />
      </div>
    </div>
  )
}

function Band({ words, reverse, dark }: { words: string[]; reverse?: boolean; dark?: boolean }) {
  const items = [...words, ...words]
  return (
    <div className={`marquee flex w-max items-center gap-8 sm:gap-10 ${reverse ? 'marquee-reverse' : ''}`}>
      {items.map((w, i) => (
        <span key={i} className="flex items-center gap-8 sm:gap-10">
          <span
            className={`font-display font-bold whitespace-nowrap ${
              dark ? 'text-xl text-ink sm:text-2xl' : 'text-3xl sm:text-5xl'
            } ${
              !dark && i % 2
                ? 'text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.6)]'
                : !dark
                  ? 'text-white'
                  : ''
            }`}
          >
            {w}
          </span>
          <Crown className={`h-5 w-5 shrink-0 sm:h-6 sm:w-6 ${dark ? 'text-ink' : 'text-gold'}`} />
        </span>
      ))}
    </div>
  )
}
