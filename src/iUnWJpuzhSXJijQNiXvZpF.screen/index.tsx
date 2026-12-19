import React, { useRef } from 'react'
import { MotionConfig } from 'framer-motion'

import { ScrollContext } from './components/scroll'
import { Intro } from './components/Intro'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { FloorRow } from './components/FloorRow'
import { TextTicker } from './components/TextTicker'
import { Statement } from './components/Statement'
import { Occasions } from './components/Occasions'
import { Prices } from './components/Prices'
import { HoursLocation } from './components/HoursLocation'
import { VideoFeature } from './components/VideoFeature'
import { BookingBand } from './components/BookingBand'
import { Footer } from './components/Footer'

type Props = Partial<typeof args>

export default function Home(props: Props) {
  const { intro, clock } = { ...args, ...props }
  const scrollRef = useRef<HTMLDivElement>(null)

  return (
    <MotionConfig reducedMotion="user">
      <ScrollContext.Provider value={scrollRef}>
        <div
          ref={scrollRef}
          className="relative h-screen overflow-y-auto overflow-x-hidden bg-ink font-sans text-white"
        >
          {intro && <Intro />}
          <Nav />
          <main>
            <Hero clock={clock as Clock} />
            <TextTicker />
            <Statement />
            <FloorRow />
            <Occasions />
            <VideoFeature />
            <Prices />
            <HoursLocation />
            <BookingBand />
          </main>
          <Footer />
        </div>
      </ScrollContext.Provider>
    </MotionConfig>
  )
}

type Clock = 'live' | 'open' | 'closed'

export const args = {
  intro: false,
  clock: 'live',
}

export const argTypes = {
  intro: { control: 'boolean' },
  clock: { control: 'radio', options: ['live', 'open', 'closed'] },
}
