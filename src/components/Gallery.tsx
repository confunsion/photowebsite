import { galleryItems } from '../data/works'
import { AccordionGallery } from './AccordionGallery'
import { ScrollReveal } from './ScrollReveal'

const items = galleryItems.map((item) => ({
  image: item.image,
  fallback: item.fallback,
  label: item.text,
  alt: item.alt,
}))

interface GalleryProps {
  onSelect: (index: number) => void
}

export function Gallery({ onSelect }: GalleryProps) {
  return (
    <section id="gallery" className="relative">
      <div className="flex min-h-[100svh] flex-col justify-center overflow-hidden bg-ink py-20 md:py-24">
        <div className="mx-auto w-full max-w-site px-5 md:px-8 xl:px-10">
          <div className="flex items-end justify-between">
            <div className="min-w-0">
              <ScrollReveal
                containerClassName="mb-4 text-[10px] uppercase tracking-[0.22em] text-muted md:mb-5"
                baseOpacity={0.14}
                stagger={0.03}
              >
                02 / Through the lens
              </ScrollReveal>
              <ScrollReveal
                as="h2"
                containerClassName="font-serif text-4xl leading-none tracking-[-0.02em] text-paper md:text-6xl"
                baseOpacity={0.12}
                stagger={0.04}
              >
                Eight frames.
              </ScrollReveal>
            </div>
            <ScrollReveal
              containerClassName="hidden pb-1 text-[9px] uppercase tracking-[0.18em] text-muted md:block"
              baseOpacity={0.14}
              stagger={0.02}
            >
              Hover to expand / click to open
            </ScrollReveal>
          </div>

          <div className="relative mt-8 md:mt-10">
            <AccordionGallery
              items={items}
              defaultIndex={2}
              height={470}
              gap={10}
              radius={14}
              expandRatio={0.52}
              tilt={6}
              parallax={0.5}
              duration={0.6}
              trigger="hover"
              accentColor="#C8FF00"
              overlayColor="#0A0A0A"
              textColor="#EDEDEA"
              revealOnEnter
              onSelect={onSelect}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
