import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { useSeo } from '../hooks/useSeo'
import { site } from '../config/site'
import { properties } from '../data/properties'
import { homeGallery } from '../data/gallery'
import { SmartImage } from '../components/ui/SmartImage'
import { LinkButton } from '../components/ui/Button'
import { SectionHeading } from '../components/ui/SectionHeading'
import { PropertyCard } from '../components/ui/PropertyCard'
import { Reveal } from '../components/ui/Reveal'
import { Icon } from '../components/ui/Icons'
import { Lightbox } from '../components/ui/Gallery'
import { Testimonials } from '../components/ui/Testimonials'
import { CtaBanner } from '../components/ui/CtaBanner'

const highlights = [
  { icon: 'wine', title: 'Elegant Celebrations', text: 'The perfect venues for life’s biggest moments.' },
  { icon: 'flower', title: 'Private Escapes', text: 'Peaceful getaways with complete privacy.' },
  { icon: 'leaf', title: 'Beautiful Surroundings', text: 'Lush greenery and serene spaces.' },
  { icon: 'bell', title: 'Exceptional Hospitality', text: 'Thoughtful service for a seamless experience.' },
]

const galleryLayout = [
  'col-span-2 md:col-span-5 h-52 md:h-80',
  'col-span-1 md:col-span-3 h-44 md:h-80',
  'col-span-1 md:col-span-4 h-44 md:h-80',
  'col-span-1 md:col-span-7 h-44 md:h-72',
  'col-span-1 md:col-span-5 h-44 md:h-72',
]

function Hero() {
  const reduce = useReducedMotion()
  const a = (d: number) => ({
    initial: reduce ? false : ({ opacity: 0, y: 30 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay: d, ease: [0.22, 1, 0.36, 1] as const },
  })
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-emerald md:min-h-[min(92vh,1000px)]">
      <motion.div
        className="absolute inset-0 -z-20"
        initial={reduce ? false : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: 'easeOut' }}
      >
        <SmartImage name="weddingGazebo" alt="Elegant outdoor wedding pavilion with floral décor surrounded by greenery" w={1920} eager sizes="100vw" className="h-full" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-emerald/85 via-emerald/45 to-black/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-emerald/80 via-transparent to-black/40" />
      <div className="container-wide pb-32 pt-36">
        <motion.p {...a(0.2)} className="eyebrow flex items-center gap-4 text-white/90">
          {site.shortName} Events &amp; Stays <span className="h-px w-14 bg-champagne" aria-hidden="true" />
        </motion.p>
        <motion.h1 {...a(0.4)} className="mt-6 max-w-3xl text-balance text-[2.5rem] leading-[1.06] tracking-[-0.015em] text-white sm:text-6xl lg:text-[4.6rem]">
          Extraordinary Spaces. <br className="hidden sm:block" />
          <em className="text-gold">Unforgettable Moments.</em>
        </motion.h1>
        <motion.p {...a(0.65)} className="mt-6 max-w-md text-base text-white/85 md:text-lg">
          Discover exceptional destinations for celebrations, getaways, and meaningful moments.
        </motion.p>
        <motion.div {...a(0.85)} className="mt-9 flex flex-wrap gap-3">
          <LinkButton to="/#properties" arrow>Explore Our Properties</LinkButton>
          <LinkButton to="/contact" variant="outline">Enquire Now</LinkButton>
        </motion.div>
      </div>
      <nav aria-label="Properties" className="absolute inset-x-0 bottom-0 hidden border-t border-white/15 bg-emerald/40 backdrop-blur-sm md:block">
        <ul className="container-wide flex divide-x divide-white/15">
          {properties.map((p) => (
            <li key={p.slug} className="flex-1 first:pl-0">
              <Link to={p.path} className="group flex items-center justify-between px-6 py-4 text-sm text-white/85 transition-colors hover:text-gold first:pl-0">
                <span><span className="eyebrow mr-3 !text-[0.6rem] text-champagne">{p.shortName}</span>{p.name}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <a href="#properties" aria-label="Scroll to properties" className="absolute bottom-24 right-10 hidden flex-col items-center gap-2 text-white/70 hover:text-gold md:flex">
        <span className="eyebrow !text-[0.6rem]">Scroll</span>
        <ChevronDown className="h-5 w-5 animate-bounce" strokeWidth={1.2} />
      </a>
    </section>
  )
}

export default function Home() {
  useSeo(site.name, site.description, '/')
  const [active, setActive] = useState<number | null>(null)

  return (
    <>
      <Hero />

      <section id="properties" className="scroll-mt-16 bg-ivory py-20 md:py-28">
        <div className="container-wide">
          <SectionHeading eyebrow="Our Properties" title="Three Destinations. Endless Possibilities." />
          <div className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-12 lg:gap-6">
            {properties.map((p, i) => <PropertyCard key={p.slug} property={p} index={i} feature={i === 0} />)}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ivory pb-20 md:pb-28">
        <svg className="pointer-events-none absolute right-0 top-4 hidden h-72 w-72 text-champagne/50 lg:block" viewBox="0 0 200 240" fill="none" stroke="currentColor" strokeWidth="0.8" aria-hidden="true">
          <path d="M190 10C140 60 110 130 100 230M100 190c-30-5-52-25-60-52 32 2 54 20 60 52zM108 150c28-6 46-26 52-52-28 2-48 22-52 52zM116 105c-22-8-36-26-38-48 22 4 36 24 38 48zM124 62c18-6 30-20 32-38-18 2-30 16-32 38z" />
        </svg>
        <div className="container-wide grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <Reveal>
            <SmartImage name="hallFloralAisle" alt="Floral wedding aisle lined with gold chairs" w={1100} sizes="(min-width:1024px) 55vw, 100vw" className="aspect-[4/3] rounded-[28px_6px_28px_6px]" position="center 60%" />
          </Reveal>
          <Reveal delay={0.15}>
            <p className="eyebrow flex items-center gap-4 text-forest">About {site.name}<span className="h-px w-10 bg-champagne" aria-hidden="true" /></p>
            <h2 className="mt-5 text-balance text-[2rem] italic text-emerald sm:text-4xl md:text-5xl">A Space for Every Special Moment</h2>
            <p className="mt-6 max-w-lg text-charcoal/80">
              At {site.name}, we believe every celebration deserves an extraordinary setting. From grand weddings to peaceful escapes, our thoughtfully curated destinations provide the perfect backdrop for life’s most memorable moments.
            </p>
            <LinkButton to="/about" arrow className="mt-8">Discover Our Story</LinkButton>
          </Reveal>
        </div>

        <div className="container-wide mt-16 md:mt-20">
          <ul className="grid grid-cols-1 gap-8 border-t border-emerald/10 pt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-emerald/10">
            {highlights.map((h, i) => (
              <Reveal key={h.title} as="li" delay={i * 0.08} className="flex items-start gap-4 lg:px-8 lg:first:pl-0">
                <Icon name={h.icon} className="h-10 w-10 shrink-0 text-champagne" strokeWidth={1} />
                <div>
                  <h3 className="text-lg text-emerald">{h.title}</h3>
                  <p className="mt-1 text-sm text-charcoal/70">{h.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ivory pb-20 md:pb-28">
        <div className="container-wide">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Gallery" title="A Glimpse of VMA Events & Stays" align="left" />
            <Link to="/gallery" className="group inline-flex items-center gap-2 text-sm font-medium tracking-wide text-champagne hover:text-forest">
              View Full Gallery <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
            {homeGallery.map((g, i) => (
              <li key={g.key} className={galleryLayout[i]}>
                <button type="button" onClick={() => setActive(i)} aria-label={`View: ${g.alt}`} className="group block h-full w-full overflow-hidden">
                  <SmartImage name={g.key} alt={g.alt} w={900} sizes="(min-width:768px) 33vw, 50vw" className="h-full" imgClassName="transition-transform duration-[1000ms] ease-[var(--ease-lux)] group-hover:scale-105" />
                </button>
              </li>
            ))}
          </ul>
        </div>
        <Lightbox images={homeGallery} index={active} onClose={() => setActive(null)} onIndex={setActive} />
      </section>

      <Testimonials />
      <CtaBanner />
    </>
  )
}
