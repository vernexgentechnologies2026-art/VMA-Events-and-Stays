import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { SmartImage } from './SmartImage'
import { photo, type PhotoKey } from '../../config/images'

export interface GalleryImage {
  key: PhotoKey
  alt: string
  aspect?: 'landscape' | 'portrait' | 'square'
}

const aspectCls = { landscape: 'aspect-[4/3]', portrait: 'aspect-[3/4]', square: 'aspect-square' }

export function Lightbox({ images, index, onClose, onIndex }: { images: GalleryImage[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const open = index !== null
  const n = images.length
  const go = useCallback((d: number) => index !== null && onIndex((index + d + n) % n), [index, n, onIndex])

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [open, go, onClose])

  const current = index !== null ? images[index] : null
  const btn = 'absolute z-10 flex h-12 w-12 items-center justify-center text-white/80 transition-colors hover:text-gold'

  return (
    <AnimatePresence>
      {current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/92 p-4 sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className={`${btn} right-3 top-3`}>
            <X className="h-7 w-7" strokeWidth={1.4} />
          </button>
          {n > 1 && (
            <>
              <button type="button" onClick={(e) => { e.stopPropagation(); go(-1) }} aria-label="Previous image" className={`${btn} left-2 top-1/2 -translate-y-1/2 sm:left-5`}>
                <ChevronLeft className="h-9 w-9" strokeWidth={1.2} />
              </button>
              <button type="button" onClick={(e) => { e.stopPropagation(); go(1) }} aria-label="Next image" className={`${btn} right-2 top-1/2 -translate-y-1/2 sm:right-5`}>
                <ChevronRight className="h-9 w-9" strokeWidth={1.2} />
              </button>
            </>
          )}
          <motion.figure
            key={current.key}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="max-h-full max-w-6xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={photo(current.key, 1800, 80)} alt={current.alt} className="max-h-[80vh] w-auto max-w-full object-contain" />
            <figcaption className="mt-3 text-center text-sm text-white/70">
              {current.alt} <span className="ml-2 text-white/40">{(index ?? 0) + 1} / {n}</span>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** Masonry-style gallery with lightbox. */
export function Gallery({ images, columns = 3 }: { images: GalleryImage[]; columns?: 2 | 3 }) {
  const [active, setActive] = useState<number | null>(null)
  return (
    <>
      <motion.ul layout className={`gap-3 sm:gap-4 [column-fill:_balance] columns-2 ${columns === 3 ? 'lg:columns-3' : ''}`}>
        <AnimatePresence mode="popLayout">
          {images.map((im, i) => (
            <motion.li
              layout
              key={im.key}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.4 }}
              className="mb-3 break-inside-avoid sm:mb-4"
            >
              <button type="button" onClick={() => setActive(i)} aria-label={`View: ${im.alt}`} className="group relative block w-full overflow-hidden">
                <SmartImage
                  name={im.key}
                  alt={im.alt}
                  w={800}
                  sizes="(min-width:1024px) 33vw, 50vw"
                  className={aspectCls[im.aspect ?? 'landscape']}
                  imgClassName="transition-transform duration-[900ms] ease-[var(--ease-lux)] group-hover:scale-105"
                />
                <span className="pointer-events-none absolute inset-0 bg-emerald/0 transition-colors duration-500 group-hover:bg-emerald/25" />
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      <Lightbox images={images} index={active} onClose={() => setActive(null)} onIndex={setActive} />
    </>
  )
}
