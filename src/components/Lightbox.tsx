import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Portfolio } from '../data/works'
import { ArrowIcon } from './ArrowIcon'
import { ResponsiveImage } from './ResponsiveImage'

interface LightboxProps {
  items: Portfolio[]
  activeIndex: number | null
  onClose: () => void
}

export function Lightbox({ items, activeIndex, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const [imageIndex, setImageIndex] = useState(0)
  const isOpen = activeIndex !== null

  useEffect(() => {
    setImageIndex(0)
  }, [activeIndex])

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  useEffect(() => {
    if (activeIndex === null) return

    const total = items[activeIndex].images.length

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') setImageIndex((index) => (index - 1 + total) % total)
      if (event.key === 'ArrowRight') setImageIndex((index) => (index + 1) % total)

      if (event.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('button, [href]')
        if (!focusable?.length) return

        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [activeIndex, items, onClose])

  if (activeIndex === null) return null

  const work = items[activeIndex]
  const total = work.images.length
  const currentSrc = work.images[imageIndex]

  const goToPrevious = () => setImageIndex((index) => (index - 1 + total) % total)
  const goToNext = () => setImageIndex((index) => (index + 1) % total)

  return createPortal(
    <div
      ref={dialogRef}
      className="fixed inset-0 z-50 bg-ink text-paper"
      role="dialog"
      aria-modal="true"
      aria-label={`${work.title} image viewer`}
    >
      <div className="relative flex h-full flex-col px-5 py-5 md:px-8 md:py-7">
        <header className="flex shrink-0 items-center justify-between">
          <p className="text-[9px] uppercase tracking-[0.2em] text-paper/55 md:text-[10px]">
            {work.title} / {String(imageIndex + 1).padStart(2, '0')}
          </p>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="group flex items-center gap-3 text-[9px] uppercase tracking-[0.18em] text-paper/70 transition-colors duration-300 hover:text-accent md:text-[10px]"
            aria-label="Close image viewer"
          >
            Close
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" className="h-5 w-5" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </header>

        <div className="flex min-h-0 flex-1 items-center justify-center py-6 md:py-8">
          <ResponsiveImage
            key={currentSrc}
            localSrc={currentSrc}
            placeholderSrc={work.placeholderSrc}
            alt={work.alt}
            className="max-h-full max-w-full object-contain"
            sizes="100vw"
          />
        </div>

        <footer className="flex shrink-0 items-end justify-between gap-5">
          <div>
            <h2 className="font-serif text-3xl leading-none md:text-5xl">{work.title}</h2>
            <p className="mt-2 text-[8px] uppercase tracking-[0.18em] text-paper/50 md:text-[10px]">{work.location}</p>
          </div>

          <div className="flex items-center gap-3">
            <p className="mr-2 hidden text-[10px] tabular-nums tracking-[0.18em] text-paper/50 sm:block">
              {String(imageIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </p>
            <button
              type="button"
              onClick={goToPrevious}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/25 transition-colors duration-300 hover:border-accent hover:text-accent md:h-12 md:w-12"
              aria-label="Previous image"
            >
              <ArrowIcon direction="left" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/25 transition-colors duration-300 hover:border-accent hover:text-accent md:h-12 md:w-12"
              aria-label="Next image"
            >
              <ArrowIcon direction="right" className="h-4 w-4" />
            </button>
          </div>
        </footer>
      </div>
    </div>,
    document.body,
  )
}
