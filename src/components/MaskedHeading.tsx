import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef } from 'react'
import { gsap } from 'gsap'
import './MaskedHeading.css'

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

const clamp = (value: number, min: number, max: number) => (value < min ? min : value > max ? max : value)

type Reveal = 'rise' | 'scale' | 'blur' | 'wipe' | 'fade' | 'none'
type Trigger = 'view' | 'mount' | 'hover'

interface GlyphState {
  x: number
  y: number
  s: number
}

interface Box {
  x: number
  y: number
  w: number
  cx: number
  cy: number
  lc: number
}

interface MaskedHeadingProps {
  text: string
  tag?: 'h1' | 'h2' | 'h3'
  src?: string
  fillScale?: number
  parallax?: number
  drift?: number
  hoverZoom?: number
  brightness?: number
  saturation?: number
  grayscale?: boolean
  reveal?: Reveal
  trigger?: Trigger
  duration?: number
  stagger?: number
  align?: 'left' | 'center' | 'right'
  weight?: number
  tracking?: number
  lineHeight?: number
  textScale?: number
  className?: string
}

export function MaskedHeading({
  text,
  tag = 'h2',
  src = '',
  fillScale = 1.25,
  parallax = 24,
  drift = 12,
  hoverZoom = 0,
  brightness = 1,
  saturation = 1,
  grayscale = false,
  reveal = 'rise',
  trigger = 'view',
  duration = 1.1,
  stagger = 0.09,
  align = 'center',
  weight = 400,
  tracking = -0.03,
  lineHeight = 0.9,
  textScale = 0.115,
  className = '',
}: MaskedHeadingProps) {
  const rootRef = useRef<HTMLElement>(null)
  const measureRef = useRef<HTMLSpanElement>(null)
  const revealRef = useRef<HTMLSpanElement>(null)
  const clipRef = useRef<HTMLSpanElement>(null)
  const mediaRef = useRef<HTMLSpanElement>(null)
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([])
  const baseRefs = useRef<Array<HTMLElement | null>>([])
  const glyphRefs = useRef<Array<SVGTextElement | null>>([])
  const boxesRef = useRef<Box[]>([])
  const statesRef = useRef<GlyphState[]>([])
  const tweenRef = useRef<gsap.core.Tween | gsap.core.Timeline | null>(null)
  const offsetRef = useRef({ x: 0, y: 0, tx: 0, ty: 0, zoom: 0 })
  const paintRef = useRef({ transform: '', filter: '' })
  const wakeRef = useRef<() => void>(() => {})

  const clipId = `mh-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const words = useMemo(() => String(text).split(/\s+/).filter(Boolean), [text])
  const glyphs = useMemo(
    () => words.flatMap((word, w) => Array.from(word).map((char) => ({ char, w }))),
    [words],
  )

  const settingsRef = useRef({ fillScale, parallax, drift, hoverZoom, brightness, saturation, grayscale, textScale })
  settingsRef.current = { fillScale, parallax, drift, hoverZoom, brightness, saturation, grayscale, textScale }

  const place = useCallback(() => {
    const root = rootRef.current
    const media = mediaRef.current
    if (!root || !media) return
    const s = settingsRef.current
    const off = offsetRef.current
    const scale = s.fillScale * (1 + Math.max(0, off.zoom))
    const maxX = Math.max(0, ((scale - 1) / 2) * root.clientWidth)
    const maxY = Math.max(0, ((scale - 1) / 2) * root.clientHeight)
    const transform = `translate3d(${clamp(off.x, -maxX, maxX).toFixed(2)}px, ${clamp(off.y, -maxY, maxY).toFixed(2)}px, 0) scale(${scale.toFixed(4)})`
    const filter = `brightness(${s.brightness}) saturate(${s.saturation})${s.grayscale ? ' grayscale(1)' : ''}`
    const paint = paintRef.current
    if (paint.transform !== transform) {
      paint.transform = transform
      media.style.transform = transform
    }
    if (paint.filter !== filter) {
      paint.filter = filter
      media.style.filter = filter
    }
  }, [])

  const renderGlyphs = useCallback(() => {
    const boxes = boxesRef.current
    const states = statesRef.current
    for (let i = 0; i < glyphRefs.current.length; i += 1) {
      const glyph = glyphRefs.current[i]
      if (!glyph) continue
      const box = boxes[i]
      const state = states[i]
      if (!box || !state || (state.x === 0 && state.y === 0 && state.s === 1)) {
        if (glyph.hasAttribute('transform')) glyph.removeAttribute('transform')
        continue
      }
      const scale = Math.max(state.s, 0.0001)
      const tx = box.cx * (1 - scale) + state.x * (box.cx - box.lc)
      const ty = box.cy * (1 - scale) + state.y
      glyph.setAttribute('transform', `translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${scale.toFixed(4)})`)
    }
  }, [])

  const sync = useCallback(() => {
    const root = rootRef.current
    const measure = measureRef.current
    if (!root || !measure) return
    const s = settingsRef.current

    root.style.fontSize = `${clamp(root.clientWidth * s.textScale, 20, 200).toFixed(1)}px`

    const computed = window.getComputedStyle(measure)
    const fontPx = parseFloat(computed.fontSize) || 48
    const rootRect = root.getBoundingClientRect()
    const ratio = root.offsetWidth ? rootRect.width / root.offsetWidth || 1 : 1
    const range = document.createRange()
    const boxes: Box[] = []
    let index = 0

    for (let w = 0; w < wordRefs.current.length; w += 1) {
      const box = wordRefs.current[w]
      const base = baseRefs.current[w]
      const node = box?.firstChild
      if (!box || !base || !node || node.nodeType !== 3) {
        index += Array.from(box?.textContent ?? '').length
        continue
      }
      const boxRect = box.getBoundingClientRect()
      const baseline = base.offsetTop
      let offset = 0
      for (const char of Array.from((node as Text).data)) {
        range.setStart(node, offset)
        range.setEnd(node, offset + char.length)
        offset += char.length
        const rect = range.getBoundingClientRect()
        const x = box.offsetLeft + (rect.left - boxRect.left) / ratio
        const width = rect.width / ratio
        boxes[index] = { x, y: baseline, w: width, cx: x + width / 2, cy: baseline - fontPx * 0.36, lc: 0 }
        index += 1
      }
    }

    const lines = new Map<number, { left: number; right: number }>()
    for (const box of boxes) {
      if (!box) continue
      const line = lines.get(box.y) ?? { left: Infinity, right: -Infinity }
      line.left = Math.min(line.left, box.x)
      line.right = Math.max(line.right, box.x + box.w)
      lines.set(box.y, line)
    }
    for (const box of boxes) {
      if (!box) continue
      const line = lines.get(box.y)
      if (line) box.lc = (line.left + line.right) / 2
    }
    boxesRef.current = boxes

    for (let i = 0; i < boxes.length; i += 1) {
      const box = boxes[i]
      const glyph = glyphRefs.current[i]
      if (!glyph || !box) continue
      glyph.setAttribute('x', box.x.toFixed(2))
      glyph.setAttribute('y', `${box.y}`)
      glyph.style.fontFamily = computed.fontFamily
      glyph.style.fontSize = computed.fontSize
      glyph.style.fontWeight = computed.fontWeight
      glyph.style.fontStyle = computed.fontStyle
      glyph.style.letterSpacing = computed.letterSpacing
    }
    renderGlyphs()
    place()
  }, [place, renderGlyphs])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    let alive = true
    let needsSync = false
    const resizeObserver = new ResizeObserver(() => {
      needsSync = true
      wake()
    })
    resizeObserver.observe(root)
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => alive && sync()).catch(() => {})
    }

    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const off = offsetRef.current
    let frameId = 0
    let last = 0
    let clock = 0
    let visible = true
    let hovering = false

    const frame = (now: number) => {
      frameId = 0
      if (needsSync) {
        needsSync = false
        sync()
      }
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0
      last = now
      const s = settingsRef.current
      const still = !!motionQuery?.matches

      if (still) {
        off.x = 0
        off.y = 0
        off.zoom = 0
      } else {
        clock += dt
        const dx = Math.sin(clock * 0.21) * s.drift
        const dy = Math.cos(clock * 0.17) * s.drift * 0.6
        const ease = 1 - Math.exp(-dt / 0.18)
        off.x += (off.tx + dx - off.x) * ease
        off.y += (off.ty + dy - off.y) * ease
        off.zoom += ((hovering ? s.hoverZoom : 0) - off.zoom) * (1 - Math.exp(-dt / 0.35))
      }

      place()
      if (visible && !still && alive) frameId = requestAnimationFrame(frame)
    }

    const wake = () => {
      if (frameId || !alive) return
      last = 0
      frameId = requestAnimationFrame(frame)
    }
    wakeRef.current = wake

    const onMove = (event: PointerEvent) => {
      const s = settingsRef.current
      const rect = root.getBoundingClientRect()
      const nx = ((event.clientX - rect.left) / (rect.width || 1)) * 2 - 1
      const ny = ((event.clientY - rect.top) / (rect.height || 1)) * 2 - 1
      off.tx = clamp(nx, -1, 1) * -Math.max(0, s.parallax)
      off.ty = clamp(ny, -1, 1) * -Math.max(0, s.parallax)
      wake()
    }

    const onEnter = (event: PointerEvent) => {
      hovering = event.pointerType !== 'touch'
      onMove(event)
      wake()
    }

    const onLeave = () => {
      hovering = false
      off.tx = 0
      off.ty = 0
      wake()
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) wake()
    })
    intersection.observe(root)

    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerenter', onEnter)
    root.addEventListener('pointerleave', onLeave)
    wake()

    return () => {
      alive = false
      cancelAnimationFrame(frameId)
      frameId = 0
      wakeRef.current = () => {}
      resizeObserver.disconnect()
      intersection.disconnect()
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerenter', onEnter)
      root.removeEventListener('pointerleave', onLeave)
    }
  }, [place, sync])

  useEffect(() => {
    wakeRef.current()
  })

  useIsomorphicLayoutEffect(() => {
    sync()
  }, [sync, words, tag, align, weight, tracking, lineHeight, textScale])

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current
    const layer = revealRef.current
    if (!root || !layer) return undefined
    const states = glyphs.map(() => ({ x: 0, y: 0, s: 1 }))
    statesRef.current = states
    if (!states.length) return undefined

    const em = () => parseFloat(window.getComputedStyle(root).fontSize) || 48
    const wordDelay = (index: number) => glyphs[index].w * stagger
    const letterDelay = (index: number) => index * stagger * 0.35

    const clearLayer = () => {
      gsap.set(layer, { opacity: 1, scale: 1 })
      layer.style.clipPath = ''
      layer.style.filter = ''
    }

    const settle = () => {
      states.forEach((state) => {
        state.x = 0
        state.y = 0
        state.s = 1
      })
      renderGlyphs()
      clearLayer()
    }

    const rest = () => {
      const size = em()
      if (reveal === 'rise') {
        states.forEach((state) => {
          state.y = size * 1.15
        })
      } else if (reveal === 'scale') {
        states.forEach((state) => {
          state.y = size * 0.1
          state.s = 0
        })
      } else if (reveal === 'blur') {
        states.forEach((state) => {
          state.x = 0.22
        })
        gsap.set(layer, { opacity: 0 })
        layer.style.filter = `blur(${(size * 0.3).toFixed(2)}px)`
      } else if (reveal === 'wipe') {
        layer.style.clipPath = 'inset(0% 100% 0% 0%)'
      } else if (reveal === 'fade') {
        gsap.set(layer, { opacity: 0, scale: 1.08 })
      }
      renderGlyphs()
    }

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    if (reveal === 'none' || reduce) {
      settle()
      return undefined
    }

    const play = () => {
      tweenRef.current?.kill()
      const size = em()
      if (reveal === 'rise') {
        clearLayer()
        tweenRef.current = gsap.fromTo(
          states,
          { x: 0, y: size * 1.15, s: 1 },
          { y: 0, duration, stagger: wordDelay, ease: 'power4.out', overwrite: 'auto', onUpdate: renderGlyphs },
        )
        renderGlyphs()
      } else if (reveal === 'scale') {
        clearLayer()
        tweenRef.current = gsap.fromTo(
          states,
          { x: 0, y: size * 0.1, s: 0 },
          { y: 0, s: 1, duration, stagger: letterDelay, ease: 'expo.out', overwrite: 'auto', onUpdate: renderGlyphs },
        )
        renderGlyphs()
      } else if (reveal === 'blur') {
        const focus = { blur: size * 0.3, opacity: 0 }
        gsap.set(layer, { scale: 1, opacity: 0 })
        layer.style.clipPath = ''
        layer.style.filter = `blur(${focus.blur.toFixed(2)}px)`
        const timeline = gsap.timeline({ onUpdate: renderGlyphs })
        timeline.fromTo(states, { x: 0.22, y: 0, s: 1 }, { x: 0, duration: duration * 1.2, ease: 'expo.out' }, 0)
        timeline.to(
          focus,
          {
            blur: 0,
            opacity: 1,
            duration: duration * 1.2,
            ease: 'power2.out',
            onUpdate: () => {
              layer.style.filter = focus.blur > 0.05 ? `blur(${focus.blur.toFixed(2)}px)` : ''
              layer.style.opacity = focus.opacity.toFixed(3)
            },
          },
          0,
        )
        tweenRef.current = timeline
        renderGlyphs()
      } else if (reveal === 'wipe') {
        settle()
        layer.style.clipPath = 'inset(0% 100% 0% 0%)'
        const state = { p: 100 }
        tweenRef.current = gsap.to(state, {
          p: 0,
          duration,
          ease: 'power3.inOut',
          overwrite: 'auto',
          onUpdate: () => {
            layer.style.clipPath = `inset(0% ${state.p}% 0% 0%)`
          },
        })
      } else {
        settle()
        tweenRef.current = gsap.fromTo(
          layer,
          { opacity: 0, scale: 1.08 },
          { opacity: 1, scale: 1, duration, ease: 'power3.out', overwrite: 'auto' },
        )
      }
    }

    if (trigger === 'hover') {
      settle()
      root.addEventListener('pointerenter', play)
      return () => {
        root.removeEventListener('pointerenter', play)
        tweenRef.current?.kill()
      }
    }

    if (trigger === 'view') {
      settle()
      rest()
      const intersection = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            play()
            intersection.disconnect()
          }
        },
        { threshold: 0.25 },
      )
      intersection.observe(root)
      return () => {
        intersection.disconnect()
        tweenRef.current?.kill()
      }
    }

    play()
    return () => tweenRef.current?.kill()
  }, [reveal, trigger, duration, stagger, glyphs, renderGlyphs])

  const Tag = tag

  return (
    <Tag
      ref={rootRef as never}
      className={`masked-heading ${className}`.trim()}
      style={{
        textAlign: align,
        fontWeight: weight,
        letterSpacing: `${tracking}em`,
        lineHeight,
      }}
      aria-label={text}
    >
      <span ref={measureRef} className="masked-heading__measure" aria-hidden="true">
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            ref={(el) => {
              wordRefs.current[i] = el
            }}
            className="masked-heading__word"
          >
            {word}
            <i
              ref={(el) => {
                baseRefs.current[i] = el
              }}
              className="masked-heading__baseline"
            />
          </span>
        ))}
      </span>

      <svg className="masked-heading__defs" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
            {glyphs.map((glyph, i) => (
              <text
                key={i}
                ref={(el) => {
                  glyphRefs.current[i] = el
                }}
              >
                {glyph.char}
              </text>
            ))}
          </clipPath>
        </defs>
      </svg>

      <span ref={revealRef} className="masked-heading__reveal" aria-hidden="true">
        <span ref={clipRef} className="masked-heading__clip" style={{ clipPath: `url(#${clipId})` }}>
          <span ref={mediaRef} className="masked-heading__media">
            {src ? <img className="masked-heading__source" src={src} alt="" draggable={false} /> : null}
          </span>
        </span>
      </span>
    </Tag>
  )
}
