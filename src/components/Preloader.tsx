import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { asset } from '../data/asset'
import { heroSlides, heroSrcFor } from '../data/works'

const CELLS = 20
const MIN_DURATION = 700
const FONT_TIMEOUT = 2500
const HARD_TIMEOUT = 20000

const thumbOf = (src: string) => src.replace('/images/hero/', '/images/hero/thumbs/')

const neededWidth = () => Math.ceil(window.innerWidth * Math.min(window.devicePixelRatio || 1, 3))

const criticalAssets = () => [
  heroSrcFor(heroSlides[0].localSrc, neededWidth()),
  asset('/images/covers/cover-01.jpg'),
  ...heroSlides.map((slide) => thumbOf(slide.localSrc)),
]

async function loadWithProgress(
  urls: string[],
  onRatio: (ratio: number) => void,
  signal: AbortSignal,
) {
  const sizes = await Promise.all(
    urls.map(async (url) => {
      try {
        const res = await fetch(url, { method: 'HEAD', signal })
        return Number(res.headers.get('content-length')) || 0
      } catch {
        return 0
      }
    }),
  )

  const byteMode = sizes.every((size) => size > 0)
  const weights = byteMode ? sizes : urls.map(() => 1)
  const total = weights.reduce((sum, weight) => sum + weight, 0)
  let settled = 0

  await Promise.all(
    urls.map(async (url, index) => {
      try {
        const res = await fetch(url, { signal })
        if (!res.body) throw new Error('no stream')
        const reader = res.body.getReader()
        let received = 0

        for (;;) {
          const { done, value } = await reader.read()
          if (done) break
          received += value.byteLength
          if (byteMode) onRatio(Math.min((settled + received) / total, 0.99))
        }
      } catch {
        // 单个资源失败不阻塞揭幕，按已完成处理
      } finally {
        settled += weights[index]
        onRatio(Math.min(settled / total, 0.99))
      }
    }),
  )

  onRatio(1)
}

function warmRemainingSlides() {
  const rest = heroSlides.slice(1)
  const width = neededWidth()

  void (async () => {
    for (const slide of rest) {
      await new Promise<void>((resolve) => {
        const image = new Image()
        image.onload = () => {
          const decoded = image.decode()
          if (decoded) decoded.then(() => resolve(), () => resolve())
          else resolve()
        }
        image.onerror = () => resolve()
        image.src = heroSrcFor(slide.localSrc, width)
      })
    }
  })()
}

interface PreloaderProps {
  onDone: () => void
}

export function Preloader({ onDone }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const finishedRef = useRef(false)
  const readyRef = useRef(false)
  const ratioRef = useRef(0)
  const shownRef = useRef(0)
  const [value, setValue] = useState(0)

  useEffect(() => {
    document.getElementById('boot')?.remove()

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const started = performance.now()
    const controller = new AbortController()
    const hardStop = window.setTimeout(() => {
      controller.abort()
      readyRef.current = true
    }, HARD_TIMEOUT)

    const finish = () => {
      if (finishedRef.current) return
      finishedRef.current = true
      setValue(100)
      warmRemainingSlides()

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

    const run = async () => {
      try {
        await loadWithProgress(criticalAssets(), (ratio) => {
          ratioRef.current = Math.max(ratioRef.current, ratio)
        }, controller.signal)

        await Promise.race([
          document.fonts?.ready ?? Promise.resolve(),
          new Promise((resolve) => window.setTimeout(resolve, FONT_TIMEOUT)),
        ])
      } finally {
        window.clearTimeout(hardStop)
        readyRef.current = true
      }
    }

    void run()

    let raf = 0
    const tick = () => {
      if (finishedRef.current) return

      const elapsed = performance.now() - started
      const target = readyRef.current ? 100 : Math.min(ratioRef.current * 100, 99)
      shownRef.current += (target - shownRef.current) * 0.16
      if (target - shownRef.current < 0.4) shownRef.current = target

      setValue(Math.round(shownRef.current))

      if (readyRef.current && shownRef.current >= 99.4 && elapsed >= MIN_DURATION) {
        finish()
        return
      }

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(hardStop)
      controller.abort()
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
