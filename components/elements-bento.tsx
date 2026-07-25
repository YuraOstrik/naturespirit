'use client'

import { Reveal } from './reveal'

const elements = [
  {
    word: 'Earth',
    src: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?q=80&w=1400&auto=format&fit=crop',
    alt: 'A verdant valley of rolling green hills under soft light',
  },
  {
    word: 'Water',
    src: 'https://images.unsplash.com/photo-1454372182658-c712e4c5a1db?q=80&w=1400&auto=format&fit=crop',
    alt: 'Ocean waves crashing against a rocky shore',
  },
  {
    word: 'Air',
    src: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=1400&auto=format&fit=crop',
    alt: 'Mist drifting through the tops of a tall pine forest',
  },
  {
    word: 'Light',
    src: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=1400&auto=format&fit=crop',
    alt: 'Golden sunlight bursting through the leaves of a forest canopy',
  },
]

export function ElementsBento() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-28 md:py-40">
      <Reveal className="mx-auto mb-16 max-w-2xl text-center md:mb-24">
        <p className="mb-4 text-sm uppercase tracking-[0.35em] text-muted-foreground">The Elements</p>
        <h2 className="text-balance font-serif text-4xl font-medium leading-tight text-foreground md:text-6xl">
          Four Forces, One Earth
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
        {elements.map((el, i) => (
          <Reveal key={el.word} delay={(i % 2) * 0.1}>
            <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
              <img
                src={el.src || '/placeholder.svg'}
                alt={el.alt}
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out will-change-transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <h3 className="absolute bottom-6 left-6 font-serif text-3xl font-medium text-white md:text-4xl">
                {el.word}
              </h3>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
