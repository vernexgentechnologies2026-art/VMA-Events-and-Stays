import { useState } from 'react'
import { photo, type PhotoKey } from '../../config/images'
import { Lotus } from './Logo'

interface Props {
  name: PhotoKey
  alt: string
  w?: number
  className?: string
  imgClassName?: string
  eager?: boolean
  sizes?: string
  position?: string
}

/** Lazy-loaded image with srcSet and a branded fallback if the remote photo fails. */
export function SmartImage({ name, alt, w = 1200, className = '', imgClassName = '', eager, sizes, position }: Props) {
  const [failed, setFailed] = useState(false)
  const widths = [Math.round(w / 2), w, Math.round(w * 1.6)].filter((n) => n >= 320)
  const srcSet = widths.map((n) => `${photo(name, n)} ${n}w`).join(', ')

  if (failed) {
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center bg-gradient-to-br from-forest to-emerald text-champagne/50 ${className}`}>
        <Lotus className="h-10 w-16" />
      </div>
    )
  }
  return (
    <div className={`overflow-hidden bg-cream ${className}`}>
      <img
        src={photo(name, w)}
        srcSet={srcSet}
        sizes={sizes ?? '(min-width:1024px) 50vw, 100vw'}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : 'auto'}
        onError={() => setFailed(true)}
        style={position ? { objectPosition: position } : undefined}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  )
}
