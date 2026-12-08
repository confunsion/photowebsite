import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { heroSlides } from '../data/works'

const MIN_DURATION = 900
const CELLS = 20

interface PreloaderProps {
  onDone: () => void
}

export function Preloader({ onDone }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const finishedRef = useRef(false)
  const [value, setValue] = useState(0)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const started = performance.now()
    const image = new Image()
    let loaded = false
    let raf = 0

    const markLoaded = () => {
      loaded = true
    }

    image.addEventListener('load', markLoaded)
    image.addEventListener('error', markLoaded)
    image.src = heroSlides[0].localSrc

    const finish = () => {
      if (finishedRef.current) return
      finishedRef.current = true
      setValue(100)

      const node = rootRef.current
      if (!node || reduced) {
        onDone()
        return
      }

      gsap.to(node, {
        yPercent: -100,
        duration: 0.85,
        ease: 'power3.inOut',
        delay: 0.12,
        onComplete: onDone,
      })
    }

    const tick = () => {
      if (finishedRef.current) return

      const elapsed = performance.now() - started

      if (loaded && elapsed >= MIN_DURATION) {
        finish()
        return
      }

      const cap = loaded ? 96 : 86
      const ratio = Math.min(elapsed / MIN_DURATION, 1)
      setValue((previous) => Math.max(previous, Math.round(ratio * cap)))
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      image.removeEventListener('load', markLoaded)
      image.removeEventListener('error', markLoaded)
    }
  }, [onDone])

  const filled = Math.round((value / 100) * CELLS)

  return (
    <div
      ref={rootRef}
      className="preloader fixed inset-0 z-[300] bg-ink"
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="absolute bottom-6 left-6 origin-bottom-left scale-[1.9] text-left md:bottom-10 md:left-10">
        <p className="text-[9px] uppercase tracking-[0.3em] text-muted">Loading</p>
        <p className="preloader__value mt-3" aria-hidden="true">
          {String(value).padStart(3, '0')}
        </p>
        <div className="preloader__cells mt-4" aria-hidden="true">
          {Array.from({ length: CELLS }, (_, index) => (
            <span
              key={index}
              className={`preloader__cell${index < filled ? ' preloader__cell--on' : ''}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
