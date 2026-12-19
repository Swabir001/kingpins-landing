import React, { ReactNode } from 'react'

import { WordReveal } from './TextFx'

export function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
        <WordReveal text={title} inView />
      </h2>
      {children && <p className="mt-3 text-base leading-relaxed text-mute">{children}</p>}
    </div>
  )
}
