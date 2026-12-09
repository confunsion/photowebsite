import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import gsap from 'gsap'
import './AccordionGallery.css'

export interface AccordionItem {
  image: string
  fallback?: string
  label?: string
  alt?: string
}

interface AccordionGalleryProps {
  items: AccordionItem[]
  defaultIndex?: number
  accentColor?: string
  overlayColor?: string
  textColor?: string
  grayscale?: boolean
  showLabels?: boolean
  duration?: number
  ease?: string
  parallax?: number
  tilt?: number
  stagger?: number
  trigger?: 'hover' | 'click'
  height?: number
  gap?: number
  radius?: number
  expandRatio?: number
  revealOnEnter?: boolean
  onSelect?: (index: number) => void
  className?: string
}

export function AccordionGallery({
  items,
  defaultIndex = 2,
  accentColor = '#C8FF00',
  overlayColor = '#0A0A0A',
  textColor = '#EDEDEA',
  grayscale = true,
  showLabels = true,
  duration = 0.6,
  ease = 'power3.out',
  parallax = 0.5,
  tilt = 6,
  stagger = 0.06,
  trigger = 'hover',
  height = 470,
  gap = 10,
  radius = 16,
  expandRatio = 0.52,
  revealOnEnter = false,
  onSelect,
  className = '',
}: AccordionGalleryProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const panelRefs = useRef<(HTMLDivElement | null)[]>([])
  const mediaRefs = useRef<(HTMLSpanElement | null)[]>([])
  const barRefs = useRef<(HTMLSpanElement | null)[]>([])
  const textRefs = useRef<(HTMLSpanElement | null)[]>([])
  const tlRef = useRef<gsap.core.Timeline | null>(null)
  const firstRunRef = useRef(true)
  const mediaSizeRef = useRef(320)
  const count = items.length

  const [prefersReduced] = useState(
    () => typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches),
  )
  const [active, setActive] = useState(() =>
    revealOnEnter && !prefersReduced ? -1 : Math.min(Math.max(defaultIndex, 0), Math.max(0, items.length - 1)),
  )

  const applyLayout = useCallback(
    (animate: boolean) => {
      const panels = panelRefs.current
      if (!panels.length) return

      const ratio = Math.min(Math.max(expandRatio, 0.2), 0.9)
      const grow = count > 1 ? (ratio * (count - 1)) / (1 - ratio) : 1
      const mediaSize = mediaSizeRef.current

      tlRef.current?.kill()
      const dur = animate && !prefersReduced ? duration : 0
      const tl = gsap.timeline()

      panels.forEach((panel, i) => {
        if (!panel) return
        const isActive = i === active
        const media = mediaRefs.current[i]
        const bar = barRefs.current[i]
        const text = textRefs.current[i]
        const rotation = active < 0 || isActive ? 0 : i < active ? tilt : -tilt

        tl.to(panel, { flexGrow: isActive ? grow : 1, rotateY: rotation, duration: dur, ease }, 0)

        if (media) {
          const drift = Math.max(-1.5, Math.min(1.5, active - i))
          const shift = drift * parallax * mediaSize * 0.06
          tl.to(
            media,
            {
              xPercent: -50,
              yPercent: -50,
              x: isActive ? 0 : shift,
              y: 0,
              '--ag-gray': grayscale ? (isActive ? 0 : 1) : 0,
              '--ag-dim': isActive ? 0 : 0.35,
              duration: dur,
              ease,
            },
            0,
          )
        }

        if (showLabels && bar && text) {
          if (isActive) {
            tl.to([bar, text], { opacity: 1, x: 0, duration: dur, ease, stagger: prefersReduced ? 0 : stagger }, 0)
          } else {
            tl.to([bar, text], { opacity: 0, x: -14, duration: dur * 0.6, ease }, 0)
          }
        }
      })

      tlRef.current = tl
    },
    [active, count, expandRatio, duration, ease, tilt, parallax, grayscale, showLabels, stagger, prefersReduced],
  )

  useEffect(() => {
    const el = rootRef.current
    if (!el) return

    const measure = () => {
      const rect = el.getBoundingClientRect()
      const total = rect.width
      const usable = Math.max(total - gap * (count - 1), 120)
      const size = Math.max(140, usable * Math.min(Math.max(expandRatio, 0.2), 0.9) * 1.22)
      mediaSizeRef.current = size
      el.style.setProperty('--ag-media-size', `${size}px`)
      applyLayout(!firstRunRef.current)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [applyLayout, gap, count, expandRatio])

  useEffect(() => {
    applyLayout(!firstRunRef.current)
    firstRunRef.current = false
  }, [applyLayout])

  useEffect(
    () => () => {
      tlRef.current?.kill()
    },
    [],
  )

  useEffect(() => {
    if (!revealOnEnter || prefersReduced) return
    const el = rootRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        setActive(Math.min(Math.max(defaultIndex, 0), count - 1))
      },
      { threshold: 0.35 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [revealOnEnter, prefersReduced, defaultIndex, count])

  const handleClick = (index: number) => {
    if (index === active) {
      onSelect?.(index)
      return
    }
    setActive(index)
  }

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleClick(index)
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((index + 1) % count)
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((index - 1 + count) % count)
    }
  }

  return (
    <div
      ref={rootRef}
      className={`accordion-gallery${className ? ` ${className}` : ''}`}
      style={
        {
          '--ag-accent': accentColor,
          '--ag-overlay': overlayColor,
          '--ag-text': textColor,
          '--ag-gap': `${gap}px`,
          '--ag-radius': `${radius}px`,
          height: `${height}px`,
        } as CSSProperties
      }
      role="list"
      aria-label="Selected photography, hover to expand and click to open"
    >
      {items.map((item, i) => {
        const isActive = i === active
        return (
          <div
            key={item.image + i}
            ref={(el) => {
              panelRefs.current[i] = el
            }}
            className={`ag-panel${isActive ? ' ag-panel--active' : ''} cursor-target`}
            style={{ borderRadius: `${radius}px` }}
            onClick={() => handleClick(i)}
            onMouseEnter={() => {
              if (trigger === 'hover') setActive(i)
            }}
            onFocus={() => setActive(i)}
            onKeyDown={(event) => handleKeyDown(i, event)}
            role="listitem"
            tabIndex={0}
            aria-current={isActive ? 'true' : undefined}
            aria-label={item.label}
            data-cursor-label="VIEW"
          >
            <span className="ag-panel__frame">
              <span
                className="ag-panel__media"
                ref={(el) => {
                  mediaRefs.current[i] = el
                }}
              >
                <img
                  src={item.image}
                  alt={item.alt || item.label || ''}
                  className="img-scan"
                  draggable={false}
                  loading="lazy"
                  onLoad={(event) => event.currentTarget.classList.remove('img-scan')}
                  onError={(event) => {
                    const img = event.currentTarget
                    if (item.fallback && img.dataset.fallback !== 'true') {
                      img.dataset.fallback = 'true'
                      img.src = item.fallback
                    } else {
                      img.style.opacity = '0'
                    }
                  }}
                />
              </span>
              <span className="ag-panel__overlay" aria-hidden="true" />
            </span>
            {showLabels && (
              <span className="ag-panel__label" aria-hidden="true">
                <span
                  className="ag-panel__bar"
                  ref={(el) => {
                    barRefs.current[i] = el
                  }}
                />
                <span
                  className="ag-panel__text"
                  ref={(el) => {
                    textRefs.current[i] = el
                  }}
                >
                  {item.label}
                </span>
              </span>
            )}
          </div>
        )
      })}
    </div>
  )
}
