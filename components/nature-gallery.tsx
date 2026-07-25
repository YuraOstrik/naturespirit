'use client'

import { Reveal } from './reveal'

type Photo = {
  src: string
  alt: string
  caption: string
  className: string
}

const photos: Photo[] = [
  {
    src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1600&auto=format&fit=crop',
    alt: 'Sunlight streaming between the trunks of a tall beech forest',
    caption: 'Morning Nave',
    className: 'md:col-span-2 md:row-span-2 aspect-[4/5]',
  },
  {
    src: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=1200&auto=format&fit=crop',
    alt: 'Two wild deer standing in a misty green meadow',
    caption: 'Watchers',
    className: 'aspect-square',
  },
  {
    src: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?q=80&w=1200&auto=format&fit=crop',
    alt: 'A waterfall cascading over mossy rocks in a lush ravine',
    caption: 'The Falling Green',
    className: 'aspect-square',
  },
  {
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1600&auto=format&fit=crop',
    alt: 'A snow-capped mountain range glowing under a dramatic sky',
    caption: 'Storm Light',
    className: 'md:col-span-2 aspect-[16/10]',
  },
  {
    src: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=1200&auto=format&fit=crop',
    alt: 'Rows of tall pine trees fading into a soft morning mist',
    caption: 'Vanishing Point',
    className: 'aspect-[3/4]',
  },
  {
    src: 'https://images.unsplash.com/photo-1454372182658-c712e4c5a1db?q=80&w=1200&auto=format&fit=crop',
    alt: 'Turquoise ocean waves rolling toward a rugged coastline',
    caption: "Tide's Edge",
    className: 'aspect-[3/4]',
  },
  {
    src: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?q=80&w=1600&auto=format&fit=crop',
    alt: 'A sweeping green valley beneath rolling clouds at golden hour',
    caption: 'The Long Valley',
    className: 'md:col-span-2 aspect-[16/10]',
  },
]

export function NatureGallery() {
  return (
    <section id="gallery" className="mx-auto max-w-7xl px-6 py-28 md:py-40">
      <Reveal className="mx-auto mb-16 max-w-2xl text-center md:mb-24">
        <p className="mb-4 text-sm uppercase tracking-[0.35em] text-muted-foreground">Nature&apos;s Gallery</p>
        <h2 className="text-balance font-serif text-4xl font-medium leading-tight text-foreground md:text-6xl">
          Fragments of a Living World
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-pretty leading-relaxed text-muted-foreground">
          Each frame a quiet moment, captured before it slipped away. Linger a while and let the wilderness reveal
          itself.
        </p>
      </Reveal>

      <div className="grid auto-rows-auto grid-cols-1 gap-4 md:grid-cols-4 md:gap-6">
        {photos.map((photo, i) => (
          <Reveal key={photo.src} delay={(i % 3) * 0.08} className={photo.className}>
            <figure className="group relative h-full w-full overflow-hidden rounded-2xl bg-muted">
              <img
                src={photo.src || '/placeholder.svg'}
                alt={photo.alt}
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out will-change-transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <figcaption className="absolute bottom-5 left-5 translate-y-3 font-serif text-xl text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:text-2xl">
                {photo.caption}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
