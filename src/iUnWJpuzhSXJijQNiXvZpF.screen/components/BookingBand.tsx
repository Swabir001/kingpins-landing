import React from 'react'
import { MessageCircle, Phone } from 'lucide-react'

import { LOGO, PHONE_LABEL, PHONE_TEL, WHATSAPP } from './data'
import { motion } from 'framer-motion'
import { Reveal } from './Reveal'
import { WordReveal } from './TextFx'

export function BookingBand() {
  return (
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <Reveal from="scale" className="relative overflow-hidden rounded-2xl bg-surface-2 ring-1 ring-line">
          <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:gap-12 lg:p-14">
            <div className="flex items-start gap-5">
              <motion.img
                src={LOGO}
                alt=""
                aria-hidden
                className="hidden h-20 w-auto shrink-0 sm:block"
                initial={{ x: -120, rotate: -360, opacity: 0 }}
                whileInView={{ x: 0, rotate: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ type: 'spring', stiffness: 70, damping: 14, delay: 0.15 }}
              />
              <div>
                <h2 className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
                  <WordReveal text="Planning a group night or an event?" inView stagger={0.04} />
                </h2>
                <p className="mt-3 text-base text-mute sm:text-lg">Message us on WhatsApp to book your lane.</p>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="btn-red inline-flex h-12 items-center justify-center gap-2 rounded-md bg-kp px-6 font-semibold whitespace-nowrap text-white"
              >
                <MessageCircle className="h-4 w-4" /> Book on WhatsApp
              </a>
              <a
                href={PHONE_TEL}
                className="btn-glass inline-flex h-12 items-center justify-center gap-2 rounded-md bg-white/5 px-6 font-semibold whitespace-nowrap text-white ring-1 ring-white/20"
              >
                <Phone className="h-4 w-4" /> Call {PHONE_LABEL}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
