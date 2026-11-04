import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { testimonials } from '../../data/testimonials'

export function Testimonials() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  const n = testimonials.length

  useEffect(() => {
    if (paused || reduce) return
    const t = setInterval(() => setI((v) => (v + 1) % n), 7000)
    return () => clearInterval(t)
  }, [paused, reduce, n])

  const arrow = 'flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white/80 transition-colors hover:border-gold hover:text-gold'
  const t = testimonials[i]

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Guest testimonials"
      className="relative overflow-hidden bg-emerald py-16 md:py-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <svg className="absolute -right-10 top-0 h-full w-72 text-champagne/10" viewBox="0 0 200 300" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
        <path d="M100 290C100 200 110 120 150 20M100 230c-30-5-50-25-58-50 28 0 48 15 58 50zM104 180c30-4 48-24 54-48-26 0-46 14-54 48zM110 120c-24-6-38-22-42-42 22 2 38 14 42 42z" />
      </svg>
      <div className="container-wide flex items-center gap-4 md:gap-10">
        <button type="button" className={`${arrow} shrink-0`} aria-label="Previous testimonial" onClick={() => setI((i - 1 + n) % n)}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="min-h-[9.5rem] flex-1 text-center" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.figure key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5 }}>
              <blockquote className="mx-auto max-w-3xl text-balance font-serif text-xl italic leading-relaxed text-white sm:text-2xl md:text-[1.75rem]">
                <span className="mr-1 text-3xl text-champagne" aria-hidden="true">“</span>
                {t.quote}
                <span className="ml-1 text-3xl text-champagne" aria-hidden="true">”</span>
              </blockquote>
              <figcaption className="mt-4 text-xs tracking-wider text-white/50">{t.author}</figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <button type="button" className={`${arrow} shrink-0`} aria-label="Next testimonial" onClick={() => setI((i + 1) % n)}>
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <div className="mt-6 flex justify-center gap-2" role="tablist" aria-label="Choose testimonial">
        {testimonials.map((_, k) => (
          <button
            key={k}
            role="tab"
            aria-selected={k === i}
            aria-label={`Testimonial ${k + 1}`}
            onClick={() => setI(k)}
            className={`h-1.5 rounded-full transition-all duration-300 ${k === i ? 'w-6 bg-gold' : 'w-1.5 bg-white/35'}`}
          />
        ))}
      </div>
    </section>
  )
}
