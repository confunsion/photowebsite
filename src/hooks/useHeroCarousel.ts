import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { gsap } from 'gsap'
import type { HeroSlide } from '../data/works'

const AUTOPLAY_DELAY = 4.2

type Direction = 1 | -1

interface HeroTransition {
  from: number
  to: number
  direction: Direction
  offset: number
}

function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return reducedMotion
}

export function useHeroCarousel(rootRef: RefObject<HTMLElement>, slides: HeroSlide[]) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [transition, setTransition] = useState<HeroTransition | null>(null)
  const animating = useRef(false)
  const reducedMotion = useReducedMotion()
  const total = slides.length

  const goTo = useCallback((target: number, direction: Direction = 1) => {
    const normalizedTarget = (target + total) % total
    if (normalizedTarget === currentIndex || animating.current) return

    if (reducedMotion) {
      setCurrentIndex(normalizedTarget)
      return
    }

    const offset = direction === 1 ? (normalizedTarget - currentIndex + total) % total : 1
    animating.current = true
    setTransition({ from: currentIndex, to: normalizedTarget, direction, offset })
  }, [currentIndex, reducedMotion, total])

  const goToNext = useCallback(() => goTo(currentIndex + 1, 1), [currentIndex, goTo])
  const goToPrevious = useCallback(() => goTo(currentIndex - 1, -1), [currentIndex, goTo])

  const trackIndices = useMemo(() => {
    const from = transition?.from ?? currentIndex

    if (transition?.direction === -1) {
      return Array.from({ length: 5 }, (_, index) => (from + index) % total)
    }

    const count = transition ? transition.offset + 4 : 4
    return Array.from({ length: count }, (_, index) => (from + index + 1) % total)
  }, [currentIndex, total, transition])

  useEffect(() => {
    const nextSlide = slides[(currentIndex + 1) % total]
    const preload = new Image()
    let active = true

    preload.onerror = () => {
      if (!active) return
      preload.onerror = null
      preload.src = nextSlide.placeholderSrc
    }
    preload.src = nextSlide.localSrc

    return () => {
      active = false
    }
  }, [currentIndex, slides, total])

  useLayoutEffect(() => {
    if (!transition || !rootRef.current) return

    if (reducedMotion) {
      setCurrentIndex(transition.to)
      setTransition(null)
      animating.current = false
      return
    }

    const root = rootRef.current
    const currentBackground = root.querySelector<HTMLElement>('[data-hero-current-background]')!
    const incomingBackground = root.querySelector<HTMLElement>('[data-hero-incoming]')!
    const incomingImage = incomingBackground.querySelector('img')!
    const track = root.querySelector<HTMLElement>('[data-hero-track]')!
    const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-hero-card]'))
    const firstCard = cards[0]
    const step = cards[1].getBoundingClientRect().left - firstCard.getBoundingClientRect().left
    const rootRect = root.getBoundingClientRect()
    const currentCopy = root.querySelector<HTMLElement>('[data-hero-copy="current"]')!
    const incomingCopy = root.querySelector<HTMLElement>('[data-hero-copy="incoming"]')!
    const currentLines = currentCopy.querySelectorAll<HTMLElement>('[data-hero-line]')
    const incomingLines = incomingCopy.querySelectorAll<HTMLElement>('[data-hero-line]')
    const currentAux = currentCopy.querySelectorAll<HTMLElement>('[data-hero-aux]')
    const incomingAux = incomingCopy.querySelectorAll<HTMLElement>('[data-hero-aux]')
    const currentCounter = root.querySelector<HTMLElement>('[data-hero-counter="current"]')!
    const incomingCounter = root.querySelector<HTMLElement>('[data-hero-counter="incoming"]')!
    const direction = transition.direction

    let initialClip = 'inset(0px 100% 0px 0px round 0px)'
    let targetCard: HTMLElement | null = null

    if (direction === 1) {
      targetCard = root.querySelector<HTMLElement>(`[data-slide-index="${transition.to}"]`)
      const cardRect = targetCard!.getBoundingClientRect()
      const top = cardRect.top - rootRect.top
      const right = rootRect.right - cardRect.right
      const bottom = rootRect.bottom - cardRect.bottom
      const left = cardRect.left - rootRect.left
      initialClip = `inset(${top}px ${right}px ${bottom}px ${left}px round 12px)`
    }

    gsap.set(currentBackground, { willChange: 'transform, opacity' })
    gsap.set(incomingBackground, { clipPath: initialClip, willChange: 'clip-path' })
    gsap.set(incomingImage, { scale: 1.1, willChange: 'transform' })
    gsap.set(track, { x: direction === -1 ? -step : 0, willChange: 'transform' })
    gsap.set(incomingLines, { yPercent: direction === 1 ? 110 : -110 })
    gsap.set(incomingAux, { y: direction === 1 ? 18 : -18, opacity: 0 })
    gsap.set(incomingCounter, { yPercent: direction === 1 ? 110 : -110 })
    gsap.set([...currentLines, ...incomingLines, currentCounter, incomingCounter], { willChange: 'transform' })
    gsap.set([...currentAux, ...incomingAux], { willChange: 'transform, opacity' })
    if (targetCard) gsap.set(targetCard, { willChange: 'transform, opacity' })

    const timeline = gsap.timeline({
      onComplete: () => {
        gsap.set(track, { x: 0, clearProps: 'willChange' })
        gsap.set(currentBackground, { clearProps: 'willChange' })
        setCurrentIndex(transition.to)
        setTransition(null)
        animating.current = false
      },
    })

    timeline
      .to(currentBackground, {
        xPercent: direction === 1 ? -12 : 12,
        scale: 0.97,
        opacity: 0.35,
        duration: 1.1,
        ease: 'power3.inOut',
      }, 0)
      .to(incomingBackground, {
        clipPath: 'inset(0px 0px 0px 0px round 0px)',
        duration: 1.1,
        ease: 'power3.inOut',
      }, 0)
      .to(incomingImage, { scale: 1, duration: 1.25, ease: 'power2.out' }, 0)
      .to(track, {
        x: direction === 1 ? -step * transition.offset : 0,
        duration: 1,
        ease: 'power3.inOut',
      }, 0)

    if (targetCard) {
      timeline.to(targetCard, { scale: 1.06, opacity: 0, duration: 0.28, ease: 'power2.out' }, 0)
    }

    timeline
      .to(currentLines, {
        yPercent: direction === 1 ? -110 : 110,
        duration: 0.48,
        stagger: 0.04,
        ease: 'power3.in',
      }, 0.08)
      .to(currentAux, { y: direction === 1 ? -12 : 12, opacity: 0, duration: 0.35, ease: 'power2.in' }, 0.08)
      .to(currentCounter, { yPercent: direction === 1 ? -110 : 110, duration: 0.45, ease: 'power3.inOut' }, 0.08)
      .to(incomingCounter, { yPercent: 0, duration: 0.55, ease: 'power3.out' }, 0.18)
      .to(incomingAux, {
        y: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.06,
        ease: 'power3.out',
      }, 0.5)
      .to(incomingLines, {
        yPercent: 0,
        duration: 0.82,
        stagger: 0.08,
        ease: 'power4.out',
      }, 0.52)

    return () => {
      timeline.kill()
    }
  }, [reducedMotion, rootRef, transition])

  useEffect(() => {
    if (reducedMotion || transition || !rootRef.current) return

    const progress = rootRef.current.querySelector<HTMLElement>('[data-hero-progress]')!
    gsap.set(progress, { willChange: 'transform' })
    const progressTween = gsap.fromTo(progress,
      { scaleX: 0 },
      { scaleX: 1, duration: AUTOPLAY_DELAY, ease: 'none' },
    )
    const autoplay = gsap.delayedCall(AUTOPLAY_DELAY, goToNext)

    return () => {
      autoplay.kill()
      progressTween.kill()
      gsap.set(progress, { scaleX: 0, clearProps: 'willChange' })
    }
  }, [currentIndex, goToNext, reducedMotion, rootRef, transition])

  return {
    currentIndex,
    transition,
    trackIndices,
    goTo,
    goToNext,
    goToPrevious,
    isTransitioning: transition !== null,
  }
}
