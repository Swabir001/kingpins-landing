import React from 'react'

import { Neon, NEON_HEX } from './data'

/** A venue photo, or — when the photo has not been supplied — a dark placeholder with a thin neon outline. */
export function Media({
  src,
  alt,
  pos,
  label,
  file,
  neon = 'blue',
  className = '',
}: {
  src: string | null
  alt: string
  pos?: string
  label: string
  file?: string
  neon?: Neon
  className?: string
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className={`absolute inset-0 h-full w-full object-cover select-none ${className}`}
        style={{ objectPosition: pos ?? '50% 50%' }}
      />
    )
  }
  const hex = NEON_HEX[neon]
  return (
    <div
      role="img"
      aria-label={`${label} photo coming soon`}
      className={`relative flex h-full w-full flex-col items-center justify-center px-3 text-center bg-gradient-to-br from-[#191924] via-[#101017] to-[#07070a] ${className}`}
    >
      <div
        aria-hidden
        className="absolute inset-2 rounded"
        style={{ boxShadow: `inset 0 0 0 1px ${hex}99, inset 0 0 24px ${hex}22, 0 0 18px ${hex}22` }}
      />
      <span className="text-xl font-semibold" style={{ color: hex }}>
        {label}
      </span>
      {file && <span className="mt-1 text-[11px] text-mute">Photo coming soon · {file}</span>}
    </div>
  )
}
