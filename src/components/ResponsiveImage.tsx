import { useEffect, useRef, useState } from 'react'

interface ResponsiveImageProps {
  localSrc: string
  placeholderSrc: string
  alt: string
  className?: string
  sizes?: string
  srcSet?: string
  loading?: 'lazy' | 'eager'
  fetchPriority?: 'high' | 'low' | 'auto'
}

export function ResponsiveImage({
  localSrc,
  placeholderSrc,
  alt,
  className = '',
  sizes,
  srcSet,
  loading = 'lazy',
  fetchPriority,
}: ResponsiveImageProps) {
  const [currentSrc, setCurrentSrc] = useState(localSrc)
  const [loaded, setLoaded] = useState(false)
  const [inView, setInView] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    setCurrentSrc(localSrc)
    setLoaded(false)
  }, [localSrc])

  useEffect(() => {
    const node = imgRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '240px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <img
      ref={imgRef}
      src={currentSrc}
      srcSet={currentSrc === localSrc ? srcSet : undefined}
      alt={alt}
      className={`${className}${inView && !loaded ? ' img-scan' : ''}`}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      sizes={sizes}
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (currentSrc !== placeholderSrc) setCurrentSrc(placeholderSrc)
      }}
    />
  )
}
