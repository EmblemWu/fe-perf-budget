import { useState } from 'react'

type ImageWithFallbackProps = {
  src: string
  alt: string
  className?: string
}

export function ImageWithFallback({ src, alt, className }: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={`image-fallback ${className ?? ''}`.trim()}
        role="img"
        aria-label={`${alt} fallback`}
      >
        Asset unavailable, placeholder shown
      </div>
    )
  }

  return (
    <img className={className} src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
  )
}
