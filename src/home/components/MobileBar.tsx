import React from 'react'
import { Navigation } from 'lucide-react'

import { DIRECTIONS, WHATSAPP } from './data'

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black/85 px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
      <div className="grid grid-cols-[1.4fr_1fr] gap-2">
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noreferrer"
          className="btn-red flex h-12 items-center justify-center rounded-md bg-kp font-semibold whitespace-nowrap text-white"
        >
          Book a lane
        </a>
        <a
          href={DIRECTIONS}
          target="_blank"
          rel="noreferrer"
          className="btn-glass flex h-12 items-center justify-center gap-2 rounded-md bg-white/15 font-semibold whitespace-nowrap text-white"
        >
          <Navigation className="h-4 w-4" /> Directions
        </a>
      </div>
    </div>
  )
}
