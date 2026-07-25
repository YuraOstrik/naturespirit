import { ScrollProgress } from '@/components/scroll-progress'
import { NatureHero } from '@/components/nature-hero'
import { CinematicScroll } from '@/components/cinematic-scroll'
import { NatureGallery } from '@/components/nature-gallery'
import { PanoramicQuote } from '@/components/panoramic-quote'
import { HorizontalExpedition } from '@/components/horizontal-expedition'
import { ElementsBento } from '@/components/elements-bento'
import { NatureFooter } from '@/components/nature-footer'

export default function Page() {
  return (
    <main className="bg-background">
      <ScrollProgress />
      <NatureHero />
      <CinematicScroll />
      <NatureGallery />
      <PanoramicQuote />
      <HorizontalExpedition />
      <ElementsBento />
      <NatureFooter />
    </main>
  )
}
