'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Reveal } from './reveal'

export function PanoramicQuote() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])

  return (
    <section
      ref={ref}
      className="relative flex min-h-[90vh] w-full items-center justify-center overflow-hidden"
    >
      <motion.div style={{ y }} className="absolute inset-x-0 -top-[12%] -bottom-[12%] will-change-transform">
        <img
          src="/scenes/redwood-cathedral.png"
          alt="Sunbeams falling through fog in a cathedral of ancient redwood trees"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </motion.div>

      <Reveal className="relative z-10 mx-6 w-full max-w-2xl">
        <figure className="rounded-3xl border border-white/20 bg-white/10 p-10 text-center backdrop-blur-md md:p-16">
          <blockquote className="text-balance font-serif text-3xl font-medium leading-snug text-white md:text-5xl">
            &ldquo;In every walk with nature one receives far more than he seeks.&rdquo;
          </blockquote>
          <figcaption className="mt-8 text-sm uppercase tracking-[0.35em] text-white/75">
            John Muir
          </figcaption>
        </figure>
      </Reveal>
    </section>
  )
}
