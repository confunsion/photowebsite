import { useEffect, useState } from 'react'

interface ResponsiveImageProps {
  localSrc: string
  placeholderSrc: string
  alt: string
  className?: string
  sizes?: string
  loading?: 'lazy' | 'eager'
}

export function ResponsiveImage({
  localSrc,
  placeholderSrc,
  alt,
  className = '',
  sizes,
  loading = 'lazy',
}: ResponsiveImageProps) {
  const [currentSrc, setCurrentSrc] = useState(localSrc)

  useEffect(() => {
    setCurrentSrc(localSrc)
  }, [localSrc])

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      sizes={sizes}
      onError={() => {
        if (currentSrc !== placeholderSrc) setCurrentSrc(placeholderSrc)
      }}
    />
  )
}
