import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText as GSAPSplitText } from 'gsap/SplitText'
import './SplitText.css'

gsap.registerPlugin(ScrollTrigger, GSAPSplitText)

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

type Effect = 'rise' | 'fade' | 'blur' | 'flip' | 'pop' | 'skew' | 'wave'
type Trigger = 'view' | 'load'
type StaggerFrom = 'start' | 'center' | 'end' | 'edges' | 'random'
type SplitType = 'chars' | 'words' | 'lines'

const waveEase = (t: number) => 1 - Math.cos(t * Math.PI * 1.5) * Math.pow(1 - t, 1.2)

const getEffect = (effect: Effect, em: number) => {
  switch (effect) {
    case 'fade':
      return { from: { opacity: 0 }, to: { opacity: 1 }, ease: 'power2.inOut' }
    case 'blur':
      return {
        from: { opacity: 0, filter: `blur(${Math.round(em * 1.4) / 10}px)` },
        to: { opacity: 1, filter: 'blur(0px)' },
        ease: 'power2.out',
      }
    case 'flip':
      return {
        from: { transformPerspective: em * 6, transformOrigin: '50% 100%', opacity: 0, rotationX: -90 },
        to: { transformPerspective: em * 6, transformOrigin: '50% 100%', opacity: 1, rotationX: 0 },
        ease: 'power3.out',
      }
    case 'pop':
      return { from: { opacity: 0, scale: 0 }, to: { opacity: 1, scale: 1 }, ease: 'back.out(1.6)' }
    case 'skew':
      return {
        from: { transformOrigin: '50% 100%', opacity: 0, x: -em * 0.4, skewX: -24 },
        to: { transformOrigin: '50% 100%', opacity: 1, x: 0, skewX: 0 },
        ease: 'expo.out',
      }
    case 'wave':
      return { from: { opacity: 0, y: em * 0.45 }, to: { opacity: 1, y: 0 }, ease: waveEase }
    default:
      return { from: { opacity: 0, y: 40 }, to: { opacity: 1, y: 0 }, ease: 'power3.out' }
  }
}

interface SplitTextProps {
  text: string
  className?: string
  effect?: Effect
  splitType?: SplitType
  delay?: number
  duration?: number
  ease?: string
  staggerFrom?: StaggerFrom
  trigger?: Trigger
  mask?: boolean
  loop?: boolean
  loopDelay?: number
  threshold?: number
  rootMargin?: string
  textAlign?: 'left' | 'center' | 'right'
  tag?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  onLetterAnimationComplete?: () => void
}

export function SplitText({
  text,
  className = '',
  effect = 'rise',
  splitType = 'chars',
  delay = 50,
  duration = 1.25,
  ease,
  staggerFrom = 'start',
  trigger = 'view',
  mask = false,
  loop = false,
  loopDelay = 1.5,
  threshold = 0.1,
  rootMargin = '-100px',
  textAlign = 'center',
  tag = 'p',
  onLetterAnimationComplete,
}: SplitTextProps) {
  const ref = useRef<HTMLElement>(null)
  const completeRef = useRef(onLetterAnimationComplete)
  const [fontsReady, setFontsReady] = useState(
    () => typeof document === 'undefined' || !document.fonts || document.fonts.status === 'loaded',
  )
  const [ready, setReady] = useState(false)

  useIsoLayoutEffect(() => {
    completeRef.current = onLetterAnimationComplete
  })

  useEffect(() => {
    if (fontsReady) return undefined
    let active = true
    document.fonts.ready.then(() => {
      if (active) setFontsReady(true)
    })
    return () => {
      active = false
    }
  }, [fontsReady])

  useIsoLayoutEffect(() => {
    const el = ref.current
    if (!el || !text || !fontsReady) return undefined

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setReady(true)
      return undefined
    }

    const unit = splitType
    const em = parseFloat(getComputedStyle(el).fontSize) || 16
    const look = getEffect(effect, em)
    const easing = ease || look.ease
    const marginMatch = /^(-?\d+(?:\.\d+)?)(px|em|rem|%)?$/.exec(rootMargin)
    const marginValue = marginMatch ? parseFloat(marginMatch[1]) : 0
    const marginUnit = marginMatch ? marginMatch[2] || 'px' : 'px'
    const sign =
      marginValue === 0 ? '' : marginValue < 0 ? `-=${Math.abs(marginValue)}${marginUnit}` : `+=${marginValue}${marginUnit}`
    const start = `top ${(1 - threshold) * 100}%${sign}`

    let pieces: Element[] = []
    let wrappers: Element[] = []
    let revealed = false
    let queued: gsap.core.Tween | null = null
    let intro: gsap.core.Timeline | null = null

    const order = () =>
      gsap.utils.distribute({ each: delay / 1000, from: staggerFrom }) as (index: number, target: Element) => number

    const animate = (initial: boolean) => {
      const timeline = gsap.timeline({
        onComplete: () => {
          revealed = true
          intro = null
          completeRef.current?.()
          if (loop) {
            queued?.kill()
            queued = gsap.delayedCall(loopDelay, cycle)
          }
        },
      })
      timeline.fromTo(
        pieces,
        { ...look.from, willChange: 'transform, opacity' },
        { ...look.to, duration, ease: easing, stagger: order(), immediateRender: initial },
        0,
      )
      return timeline
    }

    const conceal = () => {
      queued?.kill()
      queued = null
      const timeline = gsap.timeline()
      timeline.to(pieces, {
        ...look.from,
        duration: Math.max(0.35, duration * 0.55),
        ease: 'power2.in',
        stagger: order(),
      })
      return timeline
    }

    const cycle = () => {
      if (!revealed) return
      gsap.timeline({ onComplete: () => animate(false) }).add(conceal())
    }

    const split = new GSAPSplitText(el, {
      type: splitType,
      smartWrap: true,
      autoSplit: splitType === 'lines',
      mask: mask ? unit : undefined,
      linesClass: 'split-line',
      wordsClass: 'split-word',
      charsClass: 'split-char',
      reduceWhiteSpace: false,
      onSplit: (self) => {
        pieces = self[unit] as Element[]
        wrappers = self.words
        if (!pieces.length) return undefined
        if (trigger === 'load') {
          intro = animate(true)
        } else {
          intro = animate(true)
          intro.pause()
          ScrollTrigger.create({
            trigger: el,
            start,
            once: true,
            onEnter: () => intro?.play(),
            onRefresh: (self2) => {
              if (self2.progress > 0 && !revealed) intro?.play()
            },
          })
        }
        return intro
      },
    })
    setReady(true)

    return () => {
      queued?.kill()
      intro?.kill()
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === el) st.kill()
      })
      split.revert()
      wrappers.forEach((node) => {
        ;(node as HTMLElement).style.clipPath = ''
      })
    }
  }, [text, fontsReady, splitType, effect, delay, duration, ease, staggerFrom, trigger, mask, loop, loopDelay, threshold, rootMargin])

  const Tag = tag

  return (
    <Tag
      ref={ref as never}
      className={`split-parent ${className}`.trim()}
      style={{
        textAlign,
        display: 'block',
        whiteSpace: 'normal',
        wordWrap: 'break-word',
        visibility: ready ? undefined : 'hidden',
      }}
    >
      {text}
    </Tag>
  )
}
