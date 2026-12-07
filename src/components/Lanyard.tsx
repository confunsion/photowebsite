import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ResponsiveImage } from './ResponsiveImage'
import './Lanyard.css'

interface LanyardProps {
  localSrc: string
  placeholderSrc: string
  alt: string
  name: string
  role: string
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

export function Lanyard({ localSrc, placeholderSrc, alt, name, role }: LanyardProps) {
  const swingRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const swing = swingRef.current
    if (!swing) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let sway: gsap.core.Tween | null = null
    let release: gsap.core.Tween | null = null
    let drag: { id: number; x0: number; start: number } | null = null

    const startSway = () => {
      sway?.kill()
      gsap.set(swing, { rotation: -2, willChange: 'transform' })
      sway = gsap.to(swing, {
        rotation: 2,
        duration: 3.6,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      })
    }

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return
      sway?.kill()
      release?.kill()
      drag = { id: event.pointerId, x0: event.clientX, start: Number(gsap.getProperty(swing, 'rotation')) || 0 }
      swing.setPointerCapture?.(event.pointerId)
      swing.setAttribute('data-dragging', '')
    }

    const onPointerMove = (event: PointerEvent) => {
      if (!drag || drag.id !== event.pointerId) return
      const rotation = clamp(drag.start + (event.clientX - drag.x0) * 0.07, -16, 16)
      gsap.set(swing, { rotation })
    }

    const end = (event: PointerEvent) => {
      if (!drag || drag.id !== event.pointerId) return
      drag = null
      swing.removeAttribute('data-dragging')
      if (swing.hasPointerCapture?.(event.pointerId)) swing.releasePointerCapture(event.pointerId)
      release = gsap.to(swing, {
        rotation: 0,
        duration: 1.3,
        ease: 'elastic.out(1, 0.4)',
        onComplete: () => {
          gsap.set(swing, { clearProps: 'willChange' })
          startSway()
        },
      })
    }

    startSway()
    swing.addEventListener('pointerdown', onPointerDown)
    swing.addEventListener('pointermove', onPointerMove)
    swing.addEventListener('pointerup', end)
    swing.addEventListener('pointercancel', end)

    return () => {
      sway?.kill()
      release?.kill()
      swing.removeEventListener('pointerdown', onPointerDown)
      swing.removeEventListener('pointermove', onPointerMove)
      swing.removeEventListener('pointerup', end)
      swing.removeEventListener('pointercancel', end)
    }
  }, [])

  return (
    <div className="lanyard">
      <div ref={swingRef} className="lanyard__swing">
        <svg className="lanyard__straps" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M50 0 L10 58" />
          <path d="M50 0 L90 58" />
        </svg>
        <span className="lanyard__clasp" aria-hidden="true" />
        <div className="lanyard__card">
          <span className="lanyard__slot" aria-hidden="true" />
          <div className="lanyard__photo">
            <ResponsiveImage
              localSrc={localSrc}
              placeholderSrc={placeholderSrc}
              alt={alt}
              className="h-full w-full object-cover"
              sizes="240px"
            />
          </div>
          <div className="lanyard__meta">
            <p className="lanyard__name">{name}</p>
            <p className="lanyard__role">{role}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
