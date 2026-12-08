import { useCallback, useEffect, useRef, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Lightbox } from './components/Lightbox'
import { PlaylistPlayer } from './components/PlaylistPlayer'
import { Preloader } from './components/Preloader'
import { TargetCursor } from './components/TargetCursor'
import { Works } from './components/Works'
import { galleryWorks, works } from './data/works'
import { useLenis } from './hooks/useLenis'

type ViewerSource = 'works' | 'gallery'

interface ViewerState {
  source: ViewerSource
  index: number
}

export default function App() {
  const lenisRef = useLenis()
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const [viewer, setViewer] = useState<ViewerState | null>(null)
  const [introDone, setIntroDone] = useState(false)
  const [musicIntroOpen, setMusicIntroOpen] = useState(false)

  const openWork = useCallback((index: number, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger
    setViewer({ source: 'works', index })
  }, [])

  const openGalleryItem = useCallback((index: number) => {
    triggerRef.current = null
    setViewer({ source: 'gallery', index })
  }, [])

  const closeViewer = useCallback(() => {
    setViewer(null)
    requestAnimationFrame(() => triggerRef.current?.focus())
  }, [])

  useEffect(() => {
    if (viewer === null && introDone && !musicIntroOpen) lenisRef.current?.start()
    else lenisRef.current?.stop()
  }, [viewer, introDone, musicIntroOpen, lenisRef])

  return (
    <div className="bg-ink">
      <TargetCursor targetSelector=".cursor-target" cursorColor="#ffffff" />
      <Header />
      <main>
        <Hero />
        <Works onSelect={openWork} />
        <Gallery onSelect={openGalleryItem} />
        <About />
        <Contact />
      </main>
      <Lightbox
        items={viewer?.source === 'gallery' ? galleryWorks : works}
        activeIndex={viewer ? viewer.index : null}
        onClose={closeViewer}
      />
      <PlaylistPlayer introReady={introDone} onIntroOpenChange={setMusicIntroOpen} />
      {!introDone && <Preloader onDone={() => setIntroDone(true)} />}
    </div>
  )
}
