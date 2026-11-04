import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { SmartImage } from './SmartImage'
import { Icon } from './Icons'
import { Reveal } from './Reveal'
import type { Property } from '../../data/properties'

const iconFor = { hall: 'landmark', farmhouse: 'leaf', 'ecr-villa': 'home' } as const

/**
 * Editorial property tile: full-bleed photograph with text set on a deep-emerald gradient.
 * `feature` is the large tile; `compact` is used for the stacked pair beside it.
 */
export function PropertyCard({ property, index, feature }: { property: Property; index: number; feature?: boolean }) {
  return (
    <Reveal delay={index * 0.12} as="article" className={feature ? 'lg:col-span-7 lg:row-span-2' : 'lg:col-span-5'}>
      <Link
        to={property.path}
        className={`group relative isolate block overflow-hidden rounded-[4px] bg-emerald ${
          feature ? 'aspect-[4/5] sm:aspect-[16/11] lg:aspect-auto lg:h-full lg:min-h-[700px]' : 'aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px]'
        }`}
      >
        <SmartImage
          name={property.cardImage}
          alt={`${property.name} — ${property.tagline}`}
          w={feature ? 1400 : 900}
          sizes={feature ? '(min-width:1024px) 58vw, 100vw' : '(min-width:1024px) 42vw, 100vw'}
          className="absolute inset-0 -z-20"
          imgClassName="transition-transform duration-[1400ms] ease-[var(--ease-lux)] group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-emerald/95 via-emerald/55 to-emerald/5 transition-opacity duration-500 group-hover:from-emerald" />
        <div className="absolute inset-x-0 bottom-0 flex items-end gap-4 p-6 text-white sm:p-8">
          <Icon name={iconFor[property.slug]} className="mb-1.5 hidden h-9 w-9 shrink-0 text-champagne sm:block" strokeWidth={1} />
          <div>
            <p className="eyebrow !text-[0.62rem] text-champagne">{property.tagline}</p>
            <h3 className={`mt-2 text-white ${feature ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-[1.7rem]'}`}>{property.name}</h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-white/80">{property.card}</p>
            <span className="mt-4 inline-flex items-center gap-2 border-b border-champagne/60 pb-1 text-[0.78rem] font-medium tracking-[0.06em] text-gold transition-all duration-300 group-hover:gap-3.5">
              Explore {property.name}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  )
}
