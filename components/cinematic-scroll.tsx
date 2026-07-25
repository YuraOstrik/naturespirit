'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'

type Chapter = {
  src: string
  alt: string
  kicker: string
  title: string
  line: string
}

const chapters: Chapter[] = [
  {
    src: '/scenes/redwood-cathedral.png',
    alt: 'Sunbeams streaming through fog in a cathedral of ancient redwood trees',
    kicker: 'Chapter I',
    title: 'The Ancient Ones',
    line: 'Beneath a canopy older than memory, light falls like prayer.',
  },
  {
    src: '/scenes/aurora-fjord.png',
    alt: 'Green aurora borealis reflected in a still fjord ringed by snowy peaks',
    kicker: 'Chapter II',
    title: 'Northern Fire',
    line: 'The sky ignites, and the water holds its trembling reflection.',
  },
  {
    src: '/scenes/desert-dunes.png',
    alt: 'Vast orange sand dunes at dusk with long sweeping shadows',
    kicker: 'Chapter III',
    title: 'The Slow Sea',
    line: 'Wind carves the sand into waves that take a thousand years to break.',
  },
  {
    src: '/scenes/milkyway-lake.png',
    alt: 'The Milky Way arching over a still alpine lake',
    kicker: 'Chapter IV',
    title: 'Under the River of Stars',
    line: 'Look up. Everything you are was forged in that quiet blaze.',
  },
]

function ChapterLayer({
  chapter,
  index,
  count,
  progress,
}: {
  chapter: Chapter
  index: number
  count: number
  progress: MotionValue<number>
}) {
  const seg = 1 / count
  const start = index * seg
  const end = start + seg

  // Local progress within this chapter's window, clamped to [0, 1]
  // so every downstream offset stays inside the range the WAAPI allows.
  const local = useTransform(progress, [start, end], [0, 1])

  const opacity = useTransform(local, [0, 0.12, 0.85, 1], index === 0 ? [1, 1, 1, 0] : [0, 1, 1, 0])
  const scale = useTransform(local, [0, 1], [1.15, 1])
  const textY = useTransform(local, [0, 0.28], [40, 0])
  const textOpacity = useTransform(local, [0.05, 0.28, 0.78, 0.95], [0, 1, 1, 0])

  return (
    <motion.div style={{ opacity }} className="absolute inset-0 will-change-[opacity]">
      <motion.div style={{ scale }} className="absolute inset-0 will-change-transform">
        <img src={chapter.src || '/placeholder.svg'} alt={chapter.alt} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/40" />
      </motion.div>

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center will-change-transform"
      >
        <p className="mb-5 text-xs uppercase tracking-[0.45em] text-white/70">{chapter.kicker}</p>
        <h3 className="text-balance font-serif text-5xl font-medium leading-[0.98] text-white md:text-7xl lg:text-8xl">
          {chapter.title}
        </h3>
        <p className="mx-auto mt-7 max-w-xl text-pretty text-lg leading-relaxed text-white/85 md:text-xl">
          {chapter.line}
        </p>
      </motion.div>
    </motion.div>
  )
}

export function CinematicScroll() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })

  return (
    <section id="chapters" ref={ref} className="relative h-[400vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        {chapters.map((chapter, i) => (
          <ChapterLayer
            key={chapter.src}
            chapter={chapter}
            index={i}
            count={chapters.length}
            progress={scrollYProgress}
          />
        ))}

        {/* Chapter progress dots */}
        <div className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 gap-3">
          {chapters.map((c, i) => (
            <Dot key={c.src} index={i} count={chapters.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Dot({
  index,
  count,
  progress,
}: {
  index: number
  count: number
  progress: MotionValue<number>
}) {
  const seg = 1 / count
  const start = index * seg
  const end = (index + 1) * seg
  const local = useTransform(progress, [start, end], [0, 1])
  const opacity = useTransform(local, [0, 0.15, 0.85, 1], [0.35, 1, 1, 0.35])
  return <motion.span style={{ opacity }} className="h-2 w-2 rounded-full bg-white" />
}
