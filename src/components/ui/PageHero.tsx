import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { SmartImage } from './SmartImage'
import type { PhotoKey } from '../../config/images'

interface Props {
  image?: PhotoKey
  alt?: string
  eyebrow: string
  title: ReactNode
  text?: string
  actions?: ReactNode
  tall?: boolean
  position?: string
}

/** Cinematic hero used on every inner page. */
export function PageHero({ image, alt = '', eyebrow, title, text, actions, tall, position }: Props) {
  const reduce = useReducedMotion()
  const fade = (d: number) => ({
    initial: reduce ? false : ({ opacity: 0, y: 24 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: d, ease: [0.22, 1, 0.36, 1] as const },
  })
  return (
    <section className={`relative isolate flex items-end overflow-hidden bg-emerald ${tall ? 'min-h-[90svh]' : 'min-h-[62svh] md:min-h-[72svh]'}`}>
      {image ? (
        <SmartImage name={image} alt={alt} w={1920} eager sizes="100vw" position={position} className="absolute inset-0 -z-20" />
      ) : (
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-forest to-emerald" />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-emerald/90 via-emerald/35 to-black/45" />
      <div className="container-wide w-full pb-14 pt-36 md:pb-20">
        <motion.p {...fade(0.1)} className="eyebrow flex items-center gap-4 text-white/90">
          {eyebrow}
          <span className="h-px w-12 bg-champagne" aria-hidden="true" />
        </motion.p>
        <motion.h1 {...fade(0.25)} className="mt-5 max-w-3xl text-balance text-[2.5rem] text-white sm:text-5xl md:text-6xl">
          {title}
        </motion.h1>
        {text && (
          <motion.p {...fade(0.4)} className="mt-5 max-w-xl text-base text-white/85 md:text-lg">
            {text}
          </motion.p>
        )}
        {actions && (
          <motion.div {...fade(0.55)} className="mt-8 flex flex-wrap gap-3">
            {actions}
          </motion.div>
        )}
      </div>
    </section>
  )
}
