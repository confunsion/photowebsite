import { useEffect, useRef, useState, type CSSProperties, type ChangeEvent } from 'react'
import { createPortal } from 'react-dom'
import gsap from 'gsap'
import { tracks } from '../data/tracks'
import { ArrowIcon } from './ArrowIcon'
import { TiltedCard } from './TiltedCard'
import './PlaylistPlayer.css'

const format = (seconds: number) => {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0:00'
  const minutes = Math.floor(seconds / 60)
  return `${minutes}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`
}

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M8 5.4v13.2L19 12z" />
  </svg>
)

const PauseIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <rect x="7" y="5.5" width="3.4" height="13" rx="1.2" />
    <rect x="13.6" y="5.5" width="3.4" height="13" rx="1.2" />
  </svg>
)

const CollapseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)

function Equalizer({ active }: { active: boolean }) {
  return (
    <span className={`pl-bars ${active ? 'is-playing' : ''}`} aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </span>
  )
}

export function PlaylistPlayer({
  introReady,
  onIntroOpenChange,
}: {
  introReady: boolean
  onIntroOpenChange?: (open: boolean) => void
}) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const orbRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const introLayerRef = useRef<HTMLDivElement>(null)
  const introCardRef = useRef<HTMLDivElement>(null)
  const wantPlay = useRef(false)
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [failed, setFailed] = useState(false)
  const [coverOk, setCoverOk] = useState(true)
  const [intro, setIntro] = useState<'hidden' | 'card' | 'done'>('hidden')

  const track = tracks[index]
  const progress = duration > 0 ? Math.min(100, (time / duration) * 100) : 0

  useEffect(() => {
    if (!introReady || intro !== 'hidden') return
    setIntro('card')
    onIntroOpenChange?.(true)
  }, [introReady, intro, onIntroOpenChange])

  const closeIntro = (withPlay: boolean) => {
    if (withPlay) {
      wantPlay.current = true
      play()
    }

    const finish = () => {
      setIntro('done')
      onIntroOpenChange?.(false)
    }

    const card = introCardRef.current
    const orb = orbRef.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!card || !orb || reduced) {
      finish()
      return
    }

    const cardRect = card.getBoundingClientRect()
    const orbRect = orb.getBoundingClientRect()

    gsap.to(introLayerRef.current, { opacity: 0, duration: 0.6, ease: 'power2.out' })
    gsap.to(card, {
      x: orbRect.left + orbRect.width / 2 - (cardRect.left + cardRect.width / 2),
      y: orbRect.top + orbRect.height / 2 - (cardRect.top + cardRect.height / 2),
      scale: 0.06,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.inOut',
      onComplete: finish,
    })
  }

  const play = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.play().catch(() => {
      if (audio.error) setFailed(true)
    })
  }

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) play()
    else audio.pause()
  }

  const select = (next: number) => {
    wantPlay.current = true
    if (next === index) {
      play()
      return
    }
    setFailed(false)
    setCoverOk(true)
    setTime(0)
    setDuration(0)
    setIndex(next)
  }

  const shift = (direction: number) => select((index + direction + tracks.length) % tracks.length)

  useEffect(() => {
    if (!wantPlay.current) return
    audioRef.current?.play().catch(() => {})
  }, [index])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (panelRef.current?.contains(target) || orbRef.current?.contains(target)) return
      setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  const seek = (event: ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current
    const value = Number(event.target.value)
    if (!audio) return
    audio.currentTime = value
    setTime(value)
  }

  return (
    <aside
      className={`pl-dock ${open ? 'is-open' : ''} ${intro !== 'done' ? 'is-intro' : ''}`}
      aria-label="Playlist player"
    >
      <audio
        ref={audioRef}
        src={track.src}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => {
          setDuration(event.currentTarget.duration)
          setFailed(false)
        }}
        onEnded={() => shift(1)}
        onError={() => {
          setFailed(true)
          setPlaying(false)
        }}
      />

      {intro === 'card' &&
        createPortal(
          <div className="pl-intro" ref={introLayerRef} onClick={() => closeIntro(false)}>
          <div
            className="pl-intro__card"
            ref={introCardRef}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="pl-intro__cover">
              {coverOk && (
                <img src={track.cover} alt="" draggable="false" onError={() => setCoverOk(false)} />
              )}
              <button
                type="button"
                className="pl-intro__play cursor-target"
                data-cursor-label="PLAY"
                aria-label="Play playlist"
                onClick={() => closeIntro(true)}
              >
                <PlayIcon />
              </button>
            </div>
            <p className="pl-intro__hint">Tap to play</p>
            <p className="pl-intro__track">
              {track.title} · {track.artist}
            </p>
          </div>
          </div>,
          document.body,
        )}

      <button
        ref={orbRef}
        type="button"
        className="pl-orb cursor-target"
        data-cursor-label="OPEN"
        aria-expanded={open}
        aria-label="Open playlist player"
        onClick={() => setOpen(true)}
        style={{ '--pl-p': progress } as CSSProperties}
      >
        <span className="pl-orb__halo" aria-hidden="true" />
        <span className="pl-orb__core">{playing ? <PauseIcon /> : <PlayIcon />}</span>
      </button>

      <div ref={panelRef} className={`pl-panel ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <TiltedCard
          className="pl-card"
          containerWidth={300}
          containerHeight={484}
          imageWidth={300}
          imageHeight={484}
          radius={22}
          perspective={1100}
          rotateAmplitude={4}
          scaleOnHover={1.01}
          smoothness={0.6}
          glare={0.3}
          shadow={0.6}
          parallax={0.4}
          gyroscope={false}
          intro={false}
          flipOnClick={false}
        >
          <div className="pl-face">
            <div className="pl-cover">
              {track.cover && coverOk && (
                <img
                  key={track.cover}
                  src={track.cover}
                  alt=""
                  className="pl-cover__img img-scan"
                  draggable={false}
                  onLoad={(event) => event.currentTarget.classList.remove('img-scan')}
                  onError={() => setCoverOk(false)}
                />
              )}
              <span className="pl-cover__mark">{String(index + 1).padStart(2, '0')}</span>
              <button
                type="button"
                className="pl-collapse cursor-target"
                data-cursor-label="CLOSE"
                onClick={() => setOpen(false)}
                aria-label="Collapse player"
              >
                <CollapseIcon />
              </button>
            </div>

            <div className="pl-transport">
              <button
                type="button"
                className="pl-btn cursor-target"
                data-cursor-label="PREV"
                onClick={() => shift(-1)}
                aria-label="Previous track"
              >
                <ArrowIcon direction="left" className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                className="pl-play cursor-target"
                data-cursor-label={playing ? 'PAUSE' : 'PLAY'}
                onClick={toggle}
                aria-label={playing ? 'Pause' : 'Play'}
              >
                {playing ? <PauseIcon /> : <PlayIcon />}
              </button>
              <button
                type="button"
                className="pl-btn cursor-target"
                data-cursor-label="NEXT"
                onClick={() => shift(1)}
                aria-label="Next track"
              >
                <ArrowIcon direction="right" className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="pl-progress">
              <span className="pl-time">{format(time)}</span>
              <div className="pl-line">
                <div className="pl-track">
                  <div className="pl-fill" style={{ width: `${progress}%` }} />
                </div>
                <input
                  className="pl-range"
                  type="range"
                  min={0}
                  max={duration || 0}
                  step={0.1}
                  value={Math.min(time, duration || 0)}
                  onChange={seek}
                  aria-label="Seek"
                />
              </div>
              <span className="pl-time">{format(duration)}</span>
            </div>

            <div className="pl-head">
              <span className="pl-eyebrow">Queue · {String(tracks.length).padStart(2, '0')}</span>
              <span className={`pl-state ${failed ? 'is-failed' : ''}`}>
                {failed ? 'Audio not found' : `${track.title} — ${track.artist}`}
              </span>
            </div>

            <ol className="pl-list">
              {tracks.map((item, i) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`pl-item ${i === index ? 'is-active' : ''}`}
                    onClick={() => select(i)}
                    aria-current={i === index ? 'true' : undefined}
                  >
                    <span className="pl-item__no">{String(i + 1).padStart(2, '0')}</span>
                    <span className="pl-item__text">
                      <span className="pl-item__title">{item.title}</span>
                      <span className="pl-item__artist">{item.artist}</span>
                    </span>
                    {i === index && <Equalizer active={playing} />}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </TiltedCard>
      </div>
    </aside>
  )
}
