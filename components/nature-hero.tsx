'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowDown } from 'lucide-react'

export function NatureHero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '80%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex h-screen w-full items-center justify-center overflow-hidden"
    >
      <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0 will-change-transform">
        <img
          src="/scenes/cloud-peaks.png"
          alt="Countless mountain peaks rising above a vast sea of clouds at sunrise"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/70" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto max-w-4xl px-6 text-center will-change-transform"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-6 text-sm uppercase tracking-[0.4em] text-white/80"
        >
          A Visual Journey
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-balance font-serif text-6xl font-medium leading-[0.95] text-white md:text-8xl lg:text-9xl"
        >
          The Wild Calling
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mx-auto mt-8 max-w-xl text-pretty text-lg leading-relaxed text-white/85"
        >
          Where silence speaks and light dances through the canopy. An ode to the untamed beauty of our natural world.
        </motion.p>
      </motion.div>

      <motion.a
        href="#chapters"
        aria-label="Begin the journey"
        style={{ opacity: contentOpacity }}
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-white/80 transition-colors hover:text-white"
      >
        <span className="text-xs uppercase tracking-[0.3em]">Begin</span>
        <span className="animate-float-down flex h-12 w-12 items-center justify-center rounded-full border border-white/40 backdrop-blur-sm">
          <ArrowDown className="h-5 w-5" />
        </span>
      </motion.a>
    </section>
  )
}
