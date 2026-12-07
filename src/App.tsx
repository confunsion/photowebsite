import { useCallback, useEffect, useRef, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Lightbox } from './components/Lightbox'
import { PlaylistPlayer } from './components/PlaylistPlayer'
import { TargetCursor } from './components/TargetCursor'
import { Works } from './components/Works'
import { useLenis } from './hooks/useLenis'

export default function App() {
  const lenisRef = useLenis()
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const [activeWorkIndex, setActiveWorkIndex] = useState<number | null>(null)

  const openLightbox = useCallback((index: number, trigger?: HTMLButtonElement | null) => {
    triggerRef.current = trigger ?? null
    setActiveWorkIndex(index)
  }, [])

  const closeLightbox = useCallback(() => {
    setActiveWorkIndex(null)
    requestAnimationFrame(() => triggerRef.current?.focus())
  }, [])

  useEffect(() => {
    if (activeWorkIndex === null) lenisRef.current?.start()
    else lenisRef.current?.stop()
  }, [activeWorkIndex, lenisRef])

  return (
    <div className="bg-ink">
      <TargetCursor targetSelector=".cursor-target" cursorColor="#ffffff" />
      <Header />
      <main>
        <Hero />
        <Works onSelect={openLightbox} />
        <Gallery onSelect={openLightbox} />
        <About />
        <Contact />
      </main>
      <Lightbox activeIndex={activeWorkIndex} onChange={setActiveWorkIndex} onClose={closeLightbox} />
      <PlaylistPlayer />
    </div>
  )
}
