import { useRef, type CSSProperties } from 'react'
import { heroSlides, heroSrcSet, type HeroSlide } from '../data/works'
import { useHeroCarousel } from '../hooks/useHeroCarousel'
import { ArrowIcon } from './ArrowIcon'
import { ResponsiveImage } from './ResponsiveImage'
import { StarBorder } from './StarBorder'

interface HeroCopyProps {
  slide: HeroSlide
  type: 'current' | 'incoming'
}

function HeroCopy({ slide, type }: HeroCopyProps) {
  const Heading = type === 'current' ? 'h1' : 'h2'

  return (
    <div
      data-hero-copy={type}
      className="absolute inset-x-0 top-0"
      aria-hidden={type === 'incoming' ? true : undefined}
    >
      <div data-hero-aux className="mb-5 flex items-center gap-3 md:mb-7">
        <span className="h-px w-5 bg-paper/75" />
        <p className="text-[9px] uppercase tracking-[0.2em] text-paper/80 md:text-[11px]">{slide.location}</p>
      </div>

      <Heading className="font-serif text-[clamp(2.9rem,14vw,6rem)] uppercase leading-[0.8] tracking-[-0.04em] text-paper lg:text-[clamp(4.2rem,6.3vw,8.5rem)]">
        <span className="block overflow-hidden pb-[0.08em]">
          <span data-hero-line className="block whitespace-nowrap">{slide.title[0]}</span>
        </span>
        <span className="block overflow-hidden pb-[0.1em]">
          <span data-hero-line className="block whitespace-nowrap italic">{slide.title[1]}</span>
        </span>
      </Heading>

      <p data-hero-aux className="mt-5 hidden max-w-[360px] text-xs font-light leading-6 text-paper/60 md:block">
        {slide.description}
      </p>
    </div>
  )
}

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const {
    currentIndex,
    transition,
    trackIndices,
    goTo,
    goToNext,
    goToPrevious,
    isTransitioning,
  } = useHeroCarousel(heroRef, heroSlides)
  const currentSlide = heroSlides[currentIndex]
  const incomingSlide = transition ? heroSlides[transition.to] : null

  return (
    <section ref={heroRef} id="top" className="relative h-[100svh] min-h-[600px] overflow-hidden bg-ink md:min-h-[680px]" aria-label="Featured photography" style={{ '--thumb-w': 'clamp(6.4rem,10.8vw,10.5rem)' } as CSSProperties}>
      <div data-hero-current-background key={currentSlide.id} className="absolute inset-0">
        <ResponsiveImage
          localSrc={currentSlide.localSrc}
          placeholderSrc={currentSlide.placeholderSrc}
          alt={currentSlide.alt}
          className="h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          srcSet={heroSrcSet(currentSlide.localSrc)}
        />
      </div>

      {incomingSlide && (
        <div data-hero-incoming key={incomingSlide.id} className="absolute inset-0 z-10 overflow-hidden">
          <ResponsiveImage
            localSrc={incomingSlide.localSrc}
            placeholderSrc={incomingSlide.placeholderSrc}
            alt={incomingSlide.alt}
            className="h-full w-full object-cover"
            loading="eager"
            fetchPriority="low"
          sizes="100vw"
          srcSet={heroSrcSet(incomingSlide.localSrc)}
          />
        </div>
      )}
      <div className="hero-shade pointer-events-none absolute inset-0 z-[15]" />

      <div className="relative z-20 mx-auto grid h-full max-w-site grid-rows-[1fr_auto] gap-4 px-5 pb-28 pt-20 sm:gap-5 md:px-8 md:pb-32 md:pt-24 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:grid-rows-1 lg:items-center lg:gap-10 lg:pb-[76px] xl:px-10">
        <div className="relative self-center lg:translate-y-[6vh]">
          <div className="relative h-[180px] md:h-[290px] lg:h-[330px]" aria-live="polite">
            <HeroCopy key={currentSlide.id} slide={currentSlide} type="current" />
            {incomingSlide && <HeroCopy slide={incomingSlide} type="incoming" />}
          </div>

          <StarBorder
            as="a"
            href="#works"
            data-cursor-label="ENTER"
            className="cursor-target group mt-3 md:mt-5"
            radius={999}
            thickness={1}
            color="#C8FF00"
            trailColor="#C8FF00"
            glow={0.55}
            stars={1}
            trailLength={0.34}
            duration={4.5}
            hover="lap"
            clickPulse
            backgroundColor="rgba(10, 10, 10, 0.26)"
            borderColor="rgba(237, 237, 234, 0.28)"
            textColor="rgba(237, 237, 234, 0.78)"
            style={{
              padding: '5px 18px 5px 5px',
              gap: '12px',
              fontSize: '9px',
              fontWeight: 400,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
            }}
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-ink">
              <ArrowIcon direction="right" className="h-3.5 w-3.5 rotate-90" />
            </span>
            Enter portfolio
          </StarBorder>
        </div>

        <div className="min-w-0 self-end overflow-hidden py-3 lg:ml-auto lg:mr-[64px] min-[1828px]:mr-0 lg:w-[calc(4*var(--thumb-w)_+_3rem)] lg:translate-y-[24px]">
          <div data-hero-track className="flex gap-3 md:gap-4">
            {trackIndices.map((slideIndex, position) => {
              const slide = heroSlides[slideIndex]
              return (
                <button
                  key={`${slide.id}-${position}`}
                  type="button"
                  data-hero-card
                  data-slide-index={slideIndex}
                  disabled={isTransitioning}
                  onClick={() => goTo(slideIndex, 1)}
                  className="group relative aspect-[2/3] w-24 shrink-0 overflow-hidden rounded-lg bg-[#151515] text-left shadow-[0_18px_45px_rgba(0,0,0,0.24)] sm:w-32 md:w-36 lg:w-[var(--thumb-w)]"
                  aria-label={`Show ${slide.title.join(' ')}`}
                >
                  <ResponsiveImage
                    localSrc={slide.localSrc.replace('/images/hero/', '/images/hero/thumbs/')}
                    placeholderSrc={slide.thumbnailPlaceholderSrc}
                    alt={slide.alt}
                    className="h-full w-full object-cover"
                    loading="eager"
                    fetchPriority="low"
                    sizes="(max-width: 767px) 128px, 220px"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/5 to-ink/10" />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 block p-3 md:p-4">
                    <span className="mb-2 block truncate text-[7px] uppercase tracking-[0.14em] text-paper/65 md:text-[8px]">
                      {slide.location}
                    </span>
                    <span className="block text-[11px] font-medium uppercase leading-[1.05] tracking-[-0.015em] text-paper md:text-sm">
                      {slide.title[0]}<br />{slide.title[1]}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-7 z-20 md:bottom-9 lg:bottom-16">
        <div className="pointer-events-auto mx-auto flex max-w-site items-center gap-2.5 px-5 md:gap-3 md:px-8 xl:px-10">
          <button
            type="button"
            onClick={goToPrevious}
            disabled={isTransitioning}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-paper/30 text-paper transition-colors duration-300 hover:border-white hover:text-white md:h-11 md:w-11"
            aria-label="Previous hero image"
          >
            <ArrowIcon direction="left" className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goToNext}
            disabled={isTransitioning}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-paper/30 text-paper transition-colors duration-300 hover:border-white hover:text-white md:h-11 md:w-11"
            aria-label="Next hero image"
          >
            <ArrowIcon direction="right" className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
