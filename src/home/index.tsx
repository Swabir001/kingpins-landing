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

type Clock = 'live' | 'open' | 'closed'

interface Props {
  intro?: boolean
  clock?: Clock
}

export default function Home({ intro = false, clock = 'live' }: Props) {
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
            <Hero clock={clock} />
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
