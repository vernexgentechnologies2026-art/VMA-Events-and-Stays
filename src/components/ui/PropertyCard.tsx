import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { SmartImage } from './SmartImage'
import { Icon } from './Icons'
import { Reveal } from './Reveal'
import type { Property } from '../../data/properties'

const iconFor = { hall: 'landmark', farmhouse: 'leaf', 'ecr-villa': 'home' } as const

export function PropertyCard({ property, index }: { property: Property; index: number }) {
  return (
    <Reveal delay={index * 0.12} as="article">
      <Link to={property.path} className="group flex h-full flex-col overflow-hidden rounded-[10px] bg-forest shadow-[0_24px_50px_-30px_rgba(8,41,31,0.7)]">
        <SmartImage
          name={property.cardImage}
          alt={`${property.name} — ${property.tagline}`}
          w={900}
          sizes="(min-width:1024px) 33vw, 100vw"
          className="aspect-[4/3]"
          imgClassName="transition-transform duration-[1200ms] ease-[var(--ease-lux)] group-hover:scale-[1.06]"
        />
        <div className="relative flex flex-1 gap-5 p-6 pt-7 text-white md:p-7">
          <span className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-champagne/60 to-transparent" aria-hidden="true" />
          <Icon name={iconFor[property.slug]} className="mt-1 h-9 w-9 shrink-0 text-champagne" strokeWidth={1} />
          <div className="flex flex-1 flex-col">
            <h3 className="text-[1.65rem] text-white">{property.name}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-white/75">{property.card}</p>
            <span className="mt-5 inline-flex items-center gap-2 text-[0.78rem] font-medium tracking-[0.06em] text-gold">
              Explore {property.name}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  )
}
