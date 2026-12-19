import React from 'react'
import { Reveal } from './Reveal'

/** Full-width cinematic video clip, reveals on scroll. */
export function VideoFeature() {
  return (
    <section className="py-8 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <Reveal from="scale" className="flex justify-center">
          <div className="relative w-full max-w-[320px] sm:max-w-[360px] overflow-hidden rounded-2xl ring-1 ring-white/10 shadow-[0_32px_64px_-20px_rgba(0,0,0,0.8)]">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full"
              src="/video2.mov"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
