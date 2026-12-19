import React from 'react'
import { Instagram } from 'lucide-react'

import { INSTAGRAM, LOGO, PHONE_LABEL, PHONE_TEL, TIKTOK } from './data'

export function Footer() {
  return (
    <footer className="border-t border-line/60 bg-black">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <img src={LOGO} alt="Kingpins Bowling & Arcade" className="h-16 w-auto" />
          <p className="mt-4 text-sm text-mute">Bowling & Arcade, Nyali.</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">Visit</h3>
          <p className="mt-3 text-sm leading-relaxed text-mute">
            Greenwood Village, 1st floor
            <br />
            Greenwood Drive, Nyali, Mombasa
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">Hours</h3>
          <p className="mt-3 text-sm leading-relaxed text-mute">
            Mon–Thu 2 PM–10 PM
            <br />
            Fri 2 PM–12 AM
            <br />
            Sat, Sun & holidays 10 AM–12 AM
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">Contact</h3>
          <ul className="mt-1 text-sm">
            <li>
              <a href={PHONE_TEL} className="flex h-11 items-center text-mute transition-colors duration-150 hover:text-white">
                {PHONE_LABEL}
              </a>
            </li>
            <li>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 items-center gap-2 text-mute transition-colors duration-150 hover:text-white"
              >
                <Instagram className="h-4 w-4" /> Instagram @kingpinske
              </a>
            </li>
            <li>
              <a
                href={TIKTOK}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 items-center gap-2 text-mute transition-colors duration-150 hover:text-white"
              >
                <TikTokIcon /> TikTok @kingpinske
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line/60">
        <p className="mx-auto max-w-[1200px] px-4 py-6 text-xs text-mute sm:px-8">
          © {new Date().getFullYear()} Kingpins Bowling & Arcade. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1-2.6-2.6 2.6 2.6 0 0 1 3.37-2.48V9.66a5.7 5.7 0 0 0-.77-.05A5.69 5.69 0 0 0 4.17 15.3 5.69 5.69 0 0 0 9.86 21a5.69 5.69 0 0 0 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.25-1.48Z" />
    </svg>
  )
}
