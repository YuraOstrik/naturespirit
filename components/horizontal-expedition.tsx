'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

type Slide = {
  src: string
  alt: string
  label: string
  meta: string
}

const slides: Slide[] = [
  {
    src: '/scenes/bioluminescent-shore.png',
    alt: 'Glowing electric-blue bioluminescent waves on a dark night beach',
    label: 'The Glowing Tide',
    meta: 'Coastal waters · Midnight',
  },
  {
    src: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=1600&auto=format&fit=crop',
    alt: 'A waterfall cascading over mossy rocks in a lush ravine',
    label: 'Emerald Falls',
    meta: 'Temperate rainforest · Spring',
  },
  {
    src: 'https://images.unsplash.com/photo-1454372182658-c712e4c5a1db?q=80&w=1600&auto=format&fit=crop',
    alt: 'Turquoise ocean waves rolling toward a rugged coastline',
    label: 'Restless Blue',
    meta: 'Open coast · Dawn',
  },
  {
    src: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=1600&auto=format&fit=crop',
    alt: 'Two wild deer standing in a misty green meadow',
    label: 'Quiet Company',
    meta: 'Highland meadow · First frost',
  },
  {
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1600&auto=format&fit=crop',
    alt: 'A snow-capped mountain range glowing under a dramatic sky',
    label: 'The High Wild',
    meta: 'Alpine ridge · Golden hour',
  },
]

export function HorizontalExpedition() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })

  // Move the track from 0 to a negative offset so the last card rests on screen.
  const x = useTransform(scrollYProgress, [0, 1], ['2%', '-82%'])

  return (
    <section ref={ref} className="relative h-[320vh] bg-[oklch(0.2_0.02_150)]">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mb-8 px-6 md:mb-12 md:px-12">
          <p className="mb-3 text-xs uppercase tracking-[0.4em] text-white/50">The Expedition</p>
          <h2 className="text-balance font-serif text-4xl font-medium leading-tight text-white md:text-6xl">
            Wander, one horizon at a time
          </h2>
        </div>

        <motion.div style={{ x }} className="flex gap-6 px-6 will-change-transform md:gap-10 md:px-12">
          {slides.map((slide) => (
            <article
              key={slide.src}
              className="group relative h-[58vh] w-[78vw] flex-shrink-0 overflow-hidden rounded-3xl bg-black/40 md:w-[46vw]"
            >
              <img
                src={slide.src || '/placeholder.svg'}
                alt={slide.alt}
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out will-change-transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 md:p-10">
                <h3 className="font-serif text-3xl font-medium text-white md:text-4xl">{slide.label}</h3>
                <p className="mt-2 text-sm uppercase tracking-[0.25em] text-white/70">{slide.meta}</p>
              </div>
            </article>
          ))}
        </motion.div>

        <p className="mt-8 px-6 text-xs uppercase tracking-[0.3em] text-white/40 md:mt-12 md:px-12">
          Scroll to travel &rarr;
        </p>
      </div>
    </section>
  )
}
